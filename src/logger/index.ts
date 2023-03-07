import pino from 'pino'
import Config from '../config'
import CloudEnvironments from '../constants/CloudEnvironments'

// const fs = require('fs')
// const pinoms = require('pino-multi-stream')
// const streams = [
//   { stream: process.stdout },
//   { stream: fs.createWriteStream('/logs/file.log', { flags: 'a' }) }
// ]
//
// const logger = pino({ level: 'info' }, pinoms.multistream(streams))

class Logger {
  private readonly logger: pino.Logger
  private static instance: Logger

  static getInstance (): Logger {
    if (Logger.instance === undefined) {
      Logger.instance = new Logger()
    }
    return Logger.instance
  }

  private constructor () {
    // create logger based on env variable
    if (CloudEnvironments.LOCAL === Config.getInstance().env) {
      this.logger = pino({
        transport: {
          target: 'pino-pretty',
          options: {
            colorize: true,
            levelFirst: true
          }
        }
      })
    } else {
      // TODO: change to file transport @rakhi2104
      this.logger = pino({
        transport: {
          target: 'pino-pretty',
          options: {
            colorize: true,
            levelFirst: true
          }
        }
      })
    }
  }

  // TODO: add meta info support
  public info (message: string): void {
    this.logger.info(message)
  }

  // TODO: add meta info support
  public error (message: string): void {
    this.logger.error(message)
  }

  // TODO: add meta info support
  public debug (message: string): void {
    this.logger.debug(message)
  }

  // TODO: add meta info support
  public warn (message: string): void {
    this.logger.warn(message)
  }
}

export default Logger
