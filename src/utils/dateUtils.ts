import { differenceInCalendarMonths, startOfMonth } from 'date-fns'
import ms from 'ms'
import { type IDateUtils } from './IDateUtils'

class DateUtils implements IDateUtils {
  getNearestRoundedTimestamp(timestamp: number, round: string): number {
    const roundingValue = ms(round)
    return Math.round(timestamp / roundingValue) * roundingValue
  }

  getToday(): Date {
    return new Date()
  }

  getStartOfMonthTimestamp(timestamp: number | Date): Date {
    return startOfMonth(new Date(timestamp).getTime())
  }

  getStartOfMonthDateList(startDate: number, endDate: number): number[] {
    const dateList = []
    const firstStartOfMonth = this.getStartOfMonthTimestamp(startDate)
    const lastStartOfMonth = this.getStartOfMonthTimestamp(endDate)
    const diff = differenceInCalendarMonths(lastStartOfMonth, firstStartOfMonth)

    // eslint-disable-next-line no-loops/no-loops
    for (let i = 0; i <= diff; i++) {
      const pickedDate = this.getStartOfMonthTimestamp(startDate).setMonth(
        firstStartOfMonth.getMonth() + i
      )
      dateList.push(pickedDate)
    }

    return dateList
  }
}

export default DateUtils
