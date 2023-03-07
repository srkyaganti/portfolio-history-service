import pino from 'pino'
import Config from '../config'
import CloudEnvironments from '../constants/CloudEnvironments'
import { inject, singleton } from 'tsyringe'

@singleton()
class Logger {
  private readonly logger: pino.Logger

  public constructor (@inject('Config') private readonly config: Config) {
    // create logger based on env variable
    if (CloudEnvironments.LOCAL === config.env) {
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
