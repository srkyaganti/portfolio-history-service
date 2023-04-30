/* eslint-disable no-loops/no-loops */
import { addMonths, isAfter, isBefore, isEqual } from 'date-fns'
import { type IDateUtils } from './IDateUtils'

class DateUtils implements IDateUtils {
  getNearestNextStartOfDay(timestamp: number): number {
    // compute timestamps for start of next day and end of this day
    const currentDate = new Date(timestamp)
    currentDate.setUTCDate(currentDate.getUTCDate() + 1) // Set the date to the next day
    const startOfNextDay = currentDate.setUTCHours(0, 0, 0, 0) // Set the time to 00:00:00 UTC

    return startOfNextDay
  }

  getStartOfMonthDateList(startDate: number, endDate: number): number[] {
    // Get the first day of the month for start and end dates
    const startDateFirstOfMonth = new Date(startDate)
    const endDateFirstOfMonth = new Date(endDate)

    // Initialize the current date with the first month
    let currentDate = startDateFirstOfMonth

    // Initialize an empty array to store the timestamps
    const timestamps: number[] = []

    // Iterate through the months and add the timestamps to the array
    while (
      isBefore(currentDate, endDateFirstOfMonth) ||
      isEqual(currentDate, endDateFirstOfMonth)
    ) {
      timestamps.push(currentDate.getTime())
      currentDate = addMonths(currentDate, 1)
    }

    // Check if the end date is in the middle of the month and if so, add it to the timestamps array
    if (isAfter(startDate, endDateFirstOfMonth)) {
      timestamps.push(new Date(endDate).getTime())
    }

    return timestamps
  }
}

// (function(){
//   const d = new DateUtils();
//   const dList = d.getStartOfMonthDateList();
// })()

export default DateUtils
