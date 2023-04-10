import type ErrorCodes from '../../errors/ErrorCodes'

interface IActivityResponse<O> {
  success: boolean

  errorCode?: ErrorCodes

  message?: string
  output?: O
}

export {
  type IActivityResponse
}
