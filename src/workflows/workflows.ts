import { GenerateReportWorkflow } from './GenerateReportWorkflow'
import { Test } from './Test'

const GenerateReportWorkflowInstance = new GenerateReportWorkflow().execute
const TestInstance = new Test().execute

export {
  GenerateReportWorkflowInstance as GenerateReportWorkflow,
  TestInstance as Test,
}
