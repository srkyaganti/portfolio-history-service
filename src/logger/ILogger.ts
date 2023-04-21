interface ILogger {
  info: (obj: any, ...args: any[]) => void
  error: (obj: any, ...args: any[]) => void
  debug: (obj: any, ...args: any[]) => void
  warn: (obj: any, ...args: any[]) => void
}

export type { ILogger }
