import pino from 'pino'
import Config from '../config'
import { CloudEnvironmentsEnum } from '../enums/CloudEnvironments'
import { type ILogger } from './ILogger'

class Logger implements ILogger {
  private readonly logger: pino.Logger
  private readonly config: Config

  public constructor() {
    this.config = new Config()
    // create logger based on env variable
    if (this.config.env === CloudEnvironmentsEnum.DEVELOPMENT) {
      this.logger = pino({
        transport: {
          target: 'pino-pretty',
          options: {
            colorize: true,
            levelFirst: true,
            colorizeObjects: true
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
            levelFirst: true,
            colorizeObjects: true,
            singleLine: true
          }
        }
      })
    }
  }

  // TODO: add meta info support
  public info(obj: any, ...args: any[]): void {
    this.logger.info(obj, ...args)
  }

  // TODO: add meta info support
  public error(obj: any, ...args: any[]): void {
    this.logger.error(obj, ...args)
  }

  // TODO: add meta info support
  public debug(obj: any, ...args: any[]): void {
    this.logger.debug(obj, ...args)
  }

  // TODO: add meta info support
  public warn(obj: any, ...args: any[]): void {
    this.logger.warn(obj, ...args)
  }
}

export { Logger as CSLogger }
