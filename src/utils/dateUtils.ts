import { differenceInCalendarMonths, endOfMonth } from 'date-fns'

class DateUtils {
  getToday (): Date {
    return new Date()
  }

  getEndOfMonthTimestamp (timestamp: number | Date): Date {
    return endOfMonth(new Date(timestamp))
  }

  getEndOfMonthDateList (startDate: number, endDate: number): number[] {
    const dateList = []
    const firstEndOfMonth = this.getEndOfMonthTimestamp(startDate)
    const lastEndOfMonth = this.getEndOfMonthTimestamp(endDate)
    const diff = differenceInCalendarMonths(lastEndOfMonth, firstEndOfMonth)

    console.log({ firstEndOfMonth, lastEndOfMonth, diff })

    // eslint-disable-next-line no-loops/no-loops
    for (let i = 0; i <= diff; i++) {
      dateList.push(this.getEndOfMonthTimestamp(startDate).setMonth(firstEndOfMonth.getMonth() + i))
    }

    return dateList
  }
}

export default DateUtils
