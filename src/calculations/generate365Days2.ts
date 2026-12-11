import dayjs from 'dayjs';

export function generate12MonthDays2(tracker, selectedYear) {
	// console.log('selectedYear', selectedYear);
	// console.log('tracker received: ', tracker);

	const today = dayjs();
	const weekDay = today.day();
	const startDate = today.subtract(370, 'day');
	const currentYear = today.year();
	let daysToSend = [];

	daysToSend = Array.from({ length: 371 }, (_, index) => {
		const date = startDate.add(index, 'day');
		const formattedDate = date.format('YYYY-MM-DD');
		// console.log('DATE year: ', date.year());
		// console.log('current year:', currentYear);

		let dayToAdd = {};

		// If the date year is previous to the current year, we check
		// if the tracker already has that year. If so, we add its existing day.
		// If it doesn't, we add a new day object
		if (date.year() !== currentYear) {
			// console.log('year');
			const alreadyHasDaysFromPreviousYear = tracker.years.some(
				(ty) => ty.label === String(date.year()),
			);

			if (alreadyHasDaysFromPreviousYear) {
				const previousYear = tracker.years.find(
					(ty) => ty.label === String(date.year()),
				);
				const dayFromTracker = previousYear.days.find(
					(d) => String(d.dayLabel) === String(formattedDate),
				);
				dayToAdd = { ...dayFromTracker };
			} else {
				dayToAdd = {
					dayIndex: index,
					dayNumber: index,
					dayLabel: formattedDate,
					[tracker.type === 0 ? 'checked' : 'amount']:
						tracker.type === 0 ? false : 0,
					checked: false,
					notes: '',
					blockColor: 'var(--color-bg)',
					hideEventsStyle: {
						pointerEvents: 'auto',
					},
				};
			}

			// If the date is within the current year, we use the day already inside the tracker.
			// Since 'today' is the last day to appear in the heatmap, if it's a date with weekDay(0 - 6)
			// greater then the last day(today), we add an invisible date;
			// E.g. todayWeekDay = 4; 6 - 4 = 2; 370 - 2 = 368; So in this example, we stop adding
			// visible days from the tracker when index reaches 368(369 since we are using 371);
		} else if (index <= 371 - (weekDay + 1)) {
			const dayFromTracker = selectedYear.days.find(
				(d) => String(d.dayLabel) === String(formattedDate),
			);
			dayToAdd = { ...dayFromTracker };
		} else {
			dayToAdd = {
				dayIndex: index,
				dayNumber: null,
				dayLabel: formattedDate,
				[tracker.type === 0 ? 'checked' : 'amount']:
					tracker.type === 0 ? false : 0,
				notes: '',
				blockColor: 'transparent',
				hideEventsStyle: {
					pointerEvents: 'none',
				},
			};
		}
		return dayToAdd;
	});

	return daysToSend;
}
