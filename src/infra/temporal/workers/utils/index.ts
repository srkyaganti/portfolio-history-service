import { bundleWorkflowCode } from '@temporalio/worker'
import { writeFileSync } from 'fs'
import path from 'path'

class TemporalWorkerBundler {
  static bundle = async (): Promise<void> => {
    const { code } = await bundleWorkflowCode({
      workflowsPath: require.resolve('../../../../workflows'),
      ignoreModules: ['diagnostics_channel', 'url', 'v8', 'os', 'util', 'fs', 'path', 'dns', 'dgram', 'net']
    })

    const codePath = path.join(__dirname, '../workflow-bundle.js')

    writeFileSync(codePath, code)
  }
}

export default TemporalWorkerBundler
