import axios from 'axios'
import axiosRetry from 'axios-retry'
import { singleton } from 'tsyringe'

export enum HttpMethod {
  GET = 'GET',
  POST = 'POST',
  PUT = 'PUT',
  DELETE = 'DELETE',
  PATCH = 'PATCH',
}

export interface IHttpRetryConfig {
  retries: number

  backoffCoefficient: number
}

export interface IHttpConfig {
  timeout?: number

  retryConfig?: IHttpRetryConfig
}

export interface IHttpRequest<T> {
  url: string

  method: HttpMethod
  headers?: Record<string, string | number>

  data?: T

  config?: IHttpConfig
}

export interface IHttpResponse<T> {
  statusCode: number
  statusText: string
  data: T
}

export interface IHttpClient {
  call: <T, R>(request: IHttpRequest<T>) => Promise<IHttpResponse<R>>
}

@singleton()
export class HttpClient implements IHttpClient {
  private readonly defaultTimeout = 100_000 // 100 seconds
  private readonly defaultRetries = 3
  private readonly defaultBackoffCoefficient = 1

  private readonly defaultHeaders = {
    'Content-Type': 'application/json',
    Accept: 'application/json'
  }

  public async call<U, V>(request: IHttpRequest<U>): Promise<IHttpResponse<V>> {
    const { url, method, headers, data, config } = request

    // TODO: inject default config, headers
    axiosRetry(axios, {
      onRetry: (retryCount, _, config) => {
        const {
          data
        } = config
        console.log(`:: Retry attempt #${retryCount} :: `, data)
      },
      retries: (config?.retryConfig?.retries ?? this.defaultRetries),
      retryCondition: (error) => {
        // if (axiosRetry.isRetryableError(error)) {
        //   return true
        // }

        return [202, 429].includes(Number(error.response?.status))
      },
      retryDelay: (retryCount: number, error) => {
        // TODO: build better retry delay strategy based on error @rakhi2104
        // for example, if error is 429, we should wait for the time specified in the Retry-After header
        return (
          (config?.retryConfig?.backoffCoefficient ?? this.defaultBackoffCoefficient) *
          Math.pow(2, retryCount) *
          1000
        )
      }
    })

    axios.interceptors.response.use(async (response) => {
      // workaround as axios-retry only works with errors
      if (response.status === 202) {
        const err = new Error(response.statusText) as any
        err.config = response.config
        err.response = response
        throw err
        // throw new AxiosError(
        //   'Pending response',
        //   'PENDING_RESPONSE',
        //   response.config,
        //   response.request,
        //   response
        // )
      }
      return response
    })

    const axiosConfig = {
      method,
      url,
      headers: { ...this.defaultHeaders, ...headers }, // TODO: inject X-Request-ID
      data,
      timeout: this.defaultTimeout,
      ...([HttpMethod.GET].includes(method) && { params: data })
    }

    const response = await axios.request<V>(axiosConfig)

    return {
      statusCode: response.status,
      statusText: response.statusText,
      data: response.data
    }
  }
}
