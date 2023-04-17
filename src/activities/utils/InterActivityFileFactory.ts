import { inject, injectable } from 'tsyringe'
import { InterActivityFileTypes } from '../../enums/InterActivityFileTypes'
import { IFileService } from '../../services/File/IFileService'
import {
  type IInterActivityFileFactory,
  type IInterActivityFileFactoryGetFileReturnType
} from '../interfaces/IInterActivityFileFactory'
import { type IPrepareReportInputDataActivityResponse } from '../PrepareReportInputDataActivityResponseDTO'

@injectable()
class InterActivityFileFactory implements IInterActivityFileFactory {
  constructor(
    @inject('IFileService')
    private readonly fileService: IFileService
  ) {}

  async getFile(
    fileId: string,
    fileType: InterActivityFileTypes
  ): IInterActivityFileFactoryGetFileReturnType {
    const fileData = await this.fileService.getFile(fileId)
    switch (fileType) {
      case InterActivityFileTypes.REPORT_INPUT_SNAPSHOT: {
        return JSON.parse(
          fileData.toString()
        ) as IPrepareReportInputDataActivityResponse
      }
      default: {
        throw new Error('Invalid file type for Inter Activity')
      }
    }
  }

  async saveFile(
    fileId: string,
    fileType: InterActivityFileTypes,
    data: any
  ): Promise<string> {
    return await this.fileService.saveFile(fileId, data)
  }
}

export { InterActivityFileFactory }
