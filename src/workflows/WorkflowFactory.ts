import 'reflect-metadata'

// console.log({ container })

// const GenerateReportWorkflow = container.resolve<
//   IWorkflow<IGenerateReportWorkflow>
// >('IWorkflow<IGenerateReportWorkflow>')

// async function WorkflowMaster(args: any): Promise<void> {
//   await GenerateReportWorkflow.execute(args)
// }

async function WorkflowMaster(args: any): Promise<void> {
  return await Promise.resolve(args)
}

export default WorkflowMaster
