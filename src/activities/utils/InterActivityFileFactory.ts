import { inject, injectable } from 'tsyringe'
import { type InterActivityFileTypes } from '../../enums/InterActivityFileTypes'
import { IFileService } from '../../interfaces/IFileService'
import { type IInterActivityFile } from '../interfaces/IInterActivityFile'
import { type IInterActivityFileFactory } from '../interfaces/IInterActivityFileFactory'

@injectable()
class InterActivityFileFactory implements IInterActivityFileFactory {
  constructor(
    @inject('IFileService')
    private readonly fileService: IFileService
  ) {}

  getFile(
    fileId: string,
    fileType: InterActivityFileTypes
  ): IInterActivityFile<InterActivityFileTypes> {}
}

export { InterActivityFileFactory }
