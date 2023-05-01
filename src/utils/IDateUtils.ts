interface IDateUtils {
  getNearestNextStartOfDay: (timestamp: number) => number
  getStartOfMonthDateList: (startDate: number, endDate: number) => number[]
}

export { type IDateUtils }
