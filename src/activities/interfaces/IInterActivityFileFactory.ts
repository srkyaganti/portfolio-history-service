import { type InterActivityFileTypes } from '../../enums/InterActivityFileTypes'
import { type IInterActivityFile } from './IInterActivityFile'

interface IInterActivityFileFactory {
  getFile: (
    fileId: string,
    fileType: InterActivityFileTypes
  ) => IInterActivityFile<InterActivityFileTypes>
}

export type { IInterActivityFileFactory }
