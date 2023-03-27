interface ITemporalWorkers {
  initWorkers: () => Promise<void>
  shutdownWorkers: () => Promise<void>
}

export {
  type ITemporalWorkers
}
