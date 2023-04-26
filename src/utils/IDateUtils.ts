interface IDateUtils {
  getToday: () => Date

  getStartOfMonthTimestamp: (timestamp: number | Date) => Date

  getStartOfMonthDateList: (startDate: number, endDate: number) => number[]

  getNearestRoundedTimestamp: (timestamp: number, round: string) => number
}

export { type IDateUtils }
