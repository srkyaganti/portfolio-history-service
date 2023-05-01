import { bundleWorkflowCode } from '@temporalio/worker'
import { writeFileSync } from 'fs'
import path from 'path'
import Config from '../../../../config'
import { CloudEnvironmentsEnum } from '../../../../enums/CloudEnvironments'
import { type IServiceConfig } from '../../../../interfaces/IServiceConfig'
import { type ITemporalUtils } from '../../../../interfaces/ITemporalUtils'
import { type ILogger } from '../../../../logger/ILogger'
import { CSLogger } from '../../../../logger/Logger'

class TemporalWorkerBundler implements ITemporalUtils {
  private readonly logger: ILogger
  private readonly config: IServiceConfig
  constructor() {
    this.logger = new CSLogger()
    this.config = new Config()
  }

  bundle = async (): Promise<void> => {
    const env = this.config.env
    const filePath =
      env === CloudEnvironmentsEnum.DEVELOPMENT
        ? '../../../../workflows/WorkflowFactory.ts'
        : '../../../../workflows/WorkflowFactory.js'
    const { code } = await bundleWorkflowCode({
      workflowsPath: require.resolve(filePath),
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
