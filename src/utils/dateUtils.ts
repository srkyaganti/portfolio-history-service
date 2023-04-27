/* eslint-disable no-loops/no-loops */
import { addMonths, isAfter, isBefore, isEqual, startOfMonth } from 'date-fns'
import { utcToZonedTime, zonedTimeToUtc } from 'date-fns-tz'
import ms from 'ms'
import { type IDateUtils } from './IDateUtils'

class DateUtils implements IDateUtils {
  getNearestRoundedTimestamp(timestamp: number, round: string): number {
    const roundingValue = ms(round)
    return Math.round(timestamp / roundingValue) * roundingValue
  }

  getStartOfMonthDateList(startDate: number, endDate: number): number[] {
    // Convert input timestamps to Date objects
    const start = utcToZonedTime(new Date(startDate), 'Etc/UTC')
    const end = utcToZonedTime(new Date(endDate), 'Etc/UTC')

    // Get the first day of the month for start and end dates
    const startFirstOfMonth = startOfMonth(start)
    const endFirstOfMonth = startOfMonth(end)

    // Initialize the current date with the first month
    let currentDate = startFirstOfMonth

    // Initialize an empty array to store the timestamps
    const timestamps: number[] = []

    // Iterate through the months and add the timestamps to the array
    while (
      isBefore(currentDate, endFirstOfMonth) ||
      isEqual(currentDate, endFirstOfMonth)
    ) {
      timestamps.push(zonedTimeToUtc(currentDate, 'Etc/UTC').getTime())
      currentDate = addMonths(currentDate, 1)
    }

    // Check if the end date is in the middle of the month and if so, add it to the timestamps array
    if (isAfter(end, endFirstOfMonth)) {
      timestamps.push(zonedTimeToUtc(end, 'Etc/UTC').getTime())
    }

    return timestamps
  }
}

// (function(){
//   const d = new DateUtils();
//   const dList = d.getStartOfMonthDateList();
// })()

export default DateUtils
