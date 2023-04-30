import { type InterActivityFileTypes } from '../../enums/InterActivityFileTypes'
import { type IPrepareReportInputDataActivityResponse } from '../utils/PrepareReportInputDataActivityResponseDTO'

type IInterActivityFileFactoryGetFileReturnType =
  Promise<IPrepareReportInputDataActivityResponse>

interface IInterActivityFileFactory {
  getFile: (
    fileId: string,
    fileType: InterActivityFileTypes
  ) => IInterActivityFileFactoryGetFileReturnType
  saveFile: (
    fileId: string,
    fileType: InterActivityFileTypes,
    data: string | Buffer
  ) => Promise<string>
}

export type {
  IInterActivityFileFactory,
  IInterActivityFileFactoryGetFileReturnType
}
