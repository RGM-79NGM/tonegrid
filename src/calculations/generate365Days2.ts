import dayjs from 'dayjs';

export function generate12MonthDays2(tracker, selectedYear) {
	const today = dayjs();
	const weekDay = today.day();
	const startDate = today.subtract(370, 'day');
	const currentYear = today.year();
	let daysToSend = [];

	// 🥶 IMPORTANT
	// Find the sunday of 53(total columns) weeks ago and generate a
	// date starting from there until today:
	const startDate2 = dayjs().subtract(53, 'weeks').startOf('week');
	const today2 = dayjs();

	const days = Array.from(
		{ length: today.diff(startDate, 'day') + 1 },
		(_, i) => startDate.add(i, 'day').format('YYYY-MM-DD'),
	);

	console.log('Those are the days of the new solution: ', days);

	daysToSend = Array.from({ length: 371 }, (_, index) => {
		const date = startDate.add(index, 'day');
		const formattedDate = date.format('YYYY-MM-DD');

		let dayToAdd = {};

		// If the date year is previous to the current year, we check
		// if the tracker already has that year. If so, we add its existing day.
		// If it doesn't, we add a new day object
		if (date.year() !== currentYear) {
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
