import { type IActivityRequest } from './IActivityRequest'
import { type IActivityResponse } from './IActivityResponse'

interface IActivity<I, O> {
  run: (i: IActivityRequest<I>) => Promise<IActivityResponse<O>>
}

export {
  type IActivity
}
