import { bundleWorkflowCode } from '@temporalio/worker'
import { writeFileSync } from 'fs'
import path from 'path'
import 'reflect-metadata'
import { injectable } from 'tsyringe'
import { type ITemporalUtils } from '../../../../interfaces/ITemporalUtils'

@injectable()
class TemporalWorkerBundler implements ITemporalUtils {
  bundle = async (): Promise<void> => {
    const { code } = await bundleWorkflowCode({
      workflowsPath: require.resolve(
        '../../../../workflows/WorkflowFactory.ts'
      ),
      ignoreModules: [
        'diagnostics_channel',
        'url',
        'v8',
        'os',
        'util',
        'fs',
        'path',
        'dns',
        'dgram',
        'net'
      ]
    })

    const codePath = path.join(__dirname, '../workflow-bundle.js')

    writeFileSync(codePath, code)
    console.log('Wrote workflow bundle to', codePath)
  }
}

export { TemporalWorkerBundler }
