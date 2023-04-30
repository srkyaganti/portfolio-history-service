import { bundleWorkflowCode } from '@temporalio/worker'
import { writeFileSync } from 'fs'
import path from 'path'
import { type ITemporalUtils } from '../../../../interfaces/ITemporalUtils'
import { CSLogger } from '../../../../logger/Logger'

class TemporalWorkerBundler implements ITemporalUtils {
  private readonly logger: CSLogger
  constructor() {
    this.logger = new CSLogger()
  }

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
    this.logger.info(`Wrote workflow bundle to ${codePath}`)
  }
}

export { TemporalWorkerBundler }
