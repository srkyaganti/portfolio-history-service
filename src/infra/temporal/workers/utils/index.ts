import { bundleWorkflowCode } from '@temporalio/worker'
import path from 'path'
import { writeFileSync } from 'fs'

class TemporalWorkerBundler {
  static bundle = async (): Promise<void> => {
    const { code } = await bundleWorkflowCode({
      workflowsPath: require.resolve('../../../../workflows/workflows'),
      ignoreModules: ['diagnostics_channel', 'url', 'v8', 'os', 'util', 'fs', 'path', 'dns', 'dgram', 'net']
    })

    const codePath = path.join(__dirname, '../workflow-bundle.js')

    writeFileSync(codePath, code)
  }
}

export default TemporalWorkerBundler
