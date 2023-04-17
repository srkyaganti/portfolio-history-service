interface IDateUtils {
  getToday: () => Date

  getStartOfMonthTimestamp: (timestamp: number | Date) => Date

  getStartOfMonthDateList: (startDate: number, endDate: number) => number[]
}

export { type IDateUtils }
