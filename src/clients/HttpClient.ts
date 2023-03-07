import axiosRetry from 'axios-retry'
import axios from 'axios'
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

  body?: T

  query?: Record<string, string | number>

  config?: IHttpConfig

}

export interface IHttpResponse<T> {
  statusCode: number
  statusText: string
  headers: Record<string, string | number>
  data: T
}

export interface IHttpClient {
  request: <T>(request: IHttpRequest<T>) => Promise<IHttpResponse<T>>
}

@singleton()
export class HttpClient implements IHttpClient {
  private readonly defaultTimeout = 10000
  private readonly defaultRetries = 3
  private readonly defaultBackoffCoefficient = 0.5

  private readonly defaultHeaders = {
    'Content-Type': 'application/json',
    Accept: 'application/json'
  }

  public async request<U, V>(request: IHttpRequest<U>): Promise<IHttpResponse<V>> {
    const { url, method, headers, body, query, config } = request

    // TODO: inject default config, headers
    axiosRetry(axios, {
      retries: (config?.retryConfig?.retries ?? this.defaultRetries),
      retryDelay: (retryCount: number) => {
        return (
          (config?.retryConfig?.backoffCoefficient ?? this.defaultBackoffCoefficient) *
          Math.pow(2, retryCount) *
          1000
        )
      }
    })

    const axiosConfig = {
      method,
      url,
      headers: { ...this.defaultHeaders, ...headers }, // TODO: inject X-Request-ID
      data: body,
      params: query,
      timeout: config?.timeout ?? this.defaultTimeout
    }

    const response = await axios.request<T>(axiosConfig)

    return {
      statusCode: response.status,
      statusText: response.statusText,
      headers: response.headers,
      data: response.data
    }
  }
}
