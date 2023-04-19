import { InterActivityFileTypes } from '../../enums/InterActivityFileTypes'
import { FileService } from '../../services/File/FileService'
import { type IFileService } from '../../services/File/IFileService'
import {
  type IInterActivityFileFactory,
  type IInterActivityFileFactoryGetFileReturnType
} from '../interfaces/IInterActivityFileFactory'
import { type IPrepareReportInputDataActivityResponse } from '../PrepareReportInputDataActivityResponseDTO'

class InterActivityFileFactory implements IInterActivityFileFactory {
  private readonly fileService: IFileService
  constructor() {
    this.fileService = new FileService()
  }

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
