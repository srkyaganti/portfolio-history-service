import pino from 'pino'
import { inject, injectable, singleton } from 'tsyringe'
import Config from '../config'
import { CloudEnvironmentsEnum } from '../enums/CloudEnvironments'
import { type ILogger } from './ILogger'

@singleton()
@injectable()
class Logger implements ILogger {
  private readonly logger: pino.Logger

  public constructor(
    @inject('IServiceConfig') private readonly config: Config
  ) {
    // create logger based on env variable
    if (CloudEnvironmentsEnum.LOCAL === config.env) {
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
  public info(message: any): void {
    this.logger.info(message)
  }

  // TODO: add meta info support
  public error(message: any): void {
    this.logger.error(message)
  }

  // TODO: add meta info support
  public debug(message: any): void {
    this.logger.debug(message)
  }

  // TODO: add meta info support
  public warn(message: any): void {
    this.logger.warn(message)
  }
}

export default Logger
