interface IDateUtils {
  getNearestRoundedTimestamp: (timestamp: number, round: string) => number
  getStartOfMonthDateList: (startDate: number, endDate: number) => number[]
}

export { type IDateUtils }
