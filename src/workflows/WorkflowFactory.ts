import 'reflect-metadata'
import { container } from 'tsyringe'
import { type WorkflowNames } from '../enums/Workflow'
import { type IFileService } from '../interfaces/IFileService'
import { type IGenerateReportWorkflow } from './IGenerateReportWorkflow'
import { type IWorkflow } from './IWorkflow'

const fileService = container.resolve<IFileService>('IFileService')

function WorkflowFactory(): Record<
  WorkflowNames,
  (args: any) => Promise<void>
> {
  try {
    const GenerateReportWorkflow = container.resolve<
      IWorkflow<IGenerateReportWorkflow>
    >('IWorkflow<IGenerateReportWorkflow>')

    return {
      GenerateReportWorkflow: GenerateReportWorkflow.execute
    }
  } catch (e) {
    console.error(e)
  }

  throw new Error('Failed to resolve workflow')
}

export default WorkflowFactory
