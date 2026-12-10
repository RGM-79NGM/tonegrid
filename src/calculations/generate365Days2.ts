import dayjs from 'dayjs';

const year = new Date().getFullYear();
const today = dayjs();
const firstDay = today.subtract(364, 'day');

console.log('This is the first day: ', firstDay);

const firstWeekDay = new Date(year, 0, 1).getDay(); // week day number e,g: 4
const lastWeekDay = new Date(year, 11, 31).getDay(); // week day number e,g: 4
const totalDays = Array.from({ length: 371 }, (_, i) => i); // 0 -> 370 = 371

export function generate12MonthDays2(tracker) {
  let daysToSend = [];
  const weekDay = today.day();
  const startDate = today.subtract(370, 'day'); 
  const array = Array.from({ length: 371 }, (_, i) => i);
  const lastDayLimit = 371 - (6 - weekDay); 

  daysToSend =  tracker.days.map((day, i) => 
    {
      const       


const isNotIncluded = i > lastDayLimit;
      return {
			dayIndex: i,
			dayNumber: isNotIncluded ? null : i - firstWeekDay,
			dayLabel: isNotIncluded
				? null
				: startDate
						.add(i, 'day')
						.format('YYYY-MM-DD'),
      []: tracker.type === 0 ? false,
			checked: false,
			notes: '',
			blockColor: isNotIncluded ? 'transparent' : 'var(--color-bg)',
			hideEventsStyle: {
				pointerEvents: isNotIncluded ? 'none' : 'auto',
			}
      }
  })

  return daysToSend;
}

// we take today, and go back 364 days. Then we find the first day where things will start
// Now we have the first and last day.
// we then create the 371 items array. Map through that. For the first time, we add
// the first day we already have, for the second time, if the index is not 0, we add
// the next day.
// For the days that are past the last day, we add the property: notPartOf12months: true;
// That way we can check that property and if it's true, we hide that day
//
// 2nd attempt:
// Actually, since the tracker will already have days generated for the current year,
// our job is to filter those days into 12 months from today. It will probably surpass
// the current year and go back to the previous year. Since we don't have those day, we would
// need to create them. We want to have multiple years, so I would first need to check if the
// tracker has the previous year(2025); if it has, we just check from which year the
// day(03-12-2025) we are checking belongs to. E.g: 2025, then use `find()` for that day of
// the year 2025. If there's no data of the previous year, we add the day manually.
// But that raises another problem. If the we add a new entry to a day of the previous year(2025),
// and the tracker didn't had days for the year (2025), we need to create the that year days,
// although we will at maximum have to do that once, since the user cannot see more than one year
// previous to the current year(12M, 6M, 3M are all in relation to the current year 2026).
//



export function generate12MonthDays(tracker) {
	let daysToSend = [];
	const previousYear = dayjs(firstDay).year();
	const currentYear = dayjs(today).year();

	// First add the days of the current year
	const currentYearDays = tracker.days.filter(
		(td) =>
			dayjs(td.dayLabel).isBefore(today) &&
			dayjs(td.dayLabel).year() === currentYear,
	);
	let previousYearDays = [];

	const remainingAmountOfDays = 370 - currentYearDays.length;
	const startOfPreviousYear = 370 - remainingAmountOfDays;
	// Check if there's days from the previous year(2025);
	// If there is, then add those remaining days to `mountedDays`;

	if (previousYear < currentYear) {
		if (tracker?.years?.some((y) => y.number === previousYear)) {
			previousYearDays = tracker.years
				.find((y) => y.number === currentYear)
				.days.filter((_, i) => i > startOfPreviousYear);

			const combinedYearDays = [...previousYearDays, ...currentYearDays];
			daysToSend = combinedYearDays;
		} else {
			const previousYearDays = Array.from(
				{ length: remainingAmountOfDays },
				(_, i) => {
					const dayToReturn = {
						dayIndex: i,
						dayNumber: i,
						// Dynamically set the tracker property 0 === checked 1 === amount
						[tracker.type === 0 ? 'checked' : 'amount']:
							tracker.type === 0 ? false : 0,
						blockColor: 'var(--color-bg)',
						hideEventsStyle: {
							pointerEvents: 'auto',
						},

						dayLabel: dayjs(`${previousYear}-01-01`)
							.add(startOfPreviousYear + i, 'day')
							.format('YYYY-MM-DD'),
					};

					return dayToReturn;
				},
			);
			daysToSend = [...previousYearDays, ...currentYearDays];
		}
	} else {
		daysToSend = currentYearDays;
	}
	return daysToSend;
	// const dayToAdd = firstDay;
	// const days = Array.from({ length: 365 }, (_, i) => {
	// 	const dayLabel =
	// 		i === 0
	// 			? dayjs(firstDay).format('YYYY-MM-DD')
	// 			: dayjs(firstDay).add(i, 'day').format('YYYY-MM-DD');
	//
	// 	return {
	// 		dayIndex: i,
	// 		dayLabel: dayLabel,
	// 	};
	// });
	//
	// return days;
}

export function generateBinaryTrackerDays() {
	const daysNotIncluded = returnExcludedDays();
	const habitDays = Array.from({ length: 371 }, (_, i) => i).map((_, i) => {
		const isNotIncluded = daysNotIncluded.includes(i);

		return {
			dayIndex: i,
			dayNumber: isNotIncluded ? null : i - firstWeekDay,
			dayLabel: isNotIncluded
				? null
				: dayjs(`${year}-01-01`)
						.add(i - firstWeekDay, 'day')
						.format('YYYY-MM-DD'),
			checked: false,
			notes: '',
			blockColor: isNotIncluded ? 'transparent' : 'var(--color-bg)',
			hideEventsStyle: {
				pointerEvents: isNotIncluded ? 'none' : 'auto',
			},
		};
	});

	return habitDays;
}

export function generateAmountTrackerDays() {
	const daysNotIncluded = returnExcludedDays();
	const habitDays = Array.from({ length: 371 }, (_, i) => i).map((_, i) => {
		const isNotIncluded = daysNotIncluded.includes(i);

		return {
			dayIndex: i,
			dayNumber: isNotIncluded ? null : i - firstWeekDay,
			dayLabel: isNotIncluded
				? null
				: dayjs(`${year}-01-01`)
						.add(i - firstWeekDay, 'day')
						.format('YYYY-MM-DD'),
			amount: 0,
			notes: '',
			blockColor: isNotIncluded ? 'transparent' : 'var(--color-bg)',
			hideEventsStyle: {
				pointerEvents: isNotIncluded ? 'none' : 'auto',
			},
		};
	});

	return habitDays;
}

// Define the days that are not in the calendar 371 - 365 = 6 days not in
export function returnExcludedDays(): any[] {
	let notIncludedDays = [];
	let u = totalDays.length - 1;

	// const daysToRemoveBefore = firstWeekDay - 1; // 3
	// const daysToRemoveAfter = 7 - lastWeekDay; // 3
	// const sum = daysToRemoveBefore + daysToRemoveAfter;

	// const arr = Array.from({ length: sum }, (_, i) => {});

	// Add first indexes to be excluded
	for (let x = 0; x < firstWeekDay; x++) {
		const dayToAdd = totalDays[x];
		notIncludedDays = [...notIncludedDays, dayToAdd];
	}

	// Add last indexes to be excluded
	for (let x = 0; x < 6 - lastWeekDay; x++) {
		notIncludedDays = [...notIncludedDays, totalDays[u]];
		u--;
	}

	// // Add first indexes to be excluded
	// for (let x = firstWeekDay - 1; x > 0; x--) {
	// 	const dayToAdd = x === 0 ? 0 : totalDays[x - 1];
	// 	notIncludedDays = [...notIncludedDays, dayToAdd];
	// }

	// // Add last indexes to be excluded
	// for (let x = lastWeekDay - 1; x > 0; x--) {
	// 	notIncludedDays = [...notIncludedDays, totalDays[u]];
	// 	u--;
	// }

	return notIncludedDays;
}
