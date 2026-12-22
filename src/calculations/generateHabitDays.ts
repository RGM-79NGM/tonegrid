import dayjs from 'dayjs';

const year = new Date().getFullYear();
const firstWeekDay = new Date(year, 0, 1).getDay(); // week day number e,g: 4
const lastWeekDay = new Date(year, 11, 31).getDay(); // week day number e,g: 4
const totalDays = Array.from({ length: 371 }, (_, i) => i); // 0 -> 370 = 371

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
	// 	notIncludedDays = [...notInclud edDays, totalDays[u]];
	// 	u--;
	// }

	return notIncludedDays;
}

// 12 Months layout.
// In order to keep the 12M layout updated with the latest days, the property `storedToday`
// is added to the '12M' year. When the layout changes to '12M' we check if today is different
// from `storedToday`. If so, we regenerate the days, but keep the day object if it already
// exists, that way preserving any entry, notes, etc of a marked days.
export function generate12MDays({ tracker, isCreation }) {
	// Find the sunday of 53(total columns) weeks ago and generate a
	// date starting from there until today:
	const startDate = dayjs().subtract(52, 'weeks').startOf('week');

	const trackerType = tracker?.type;
	const today = dayjs();

	let newDays = Array.from(
		{ length: today.diff(startDate, 'day') + 1 },
		(_, i) =>
			trackerType === 0
				? {
						dayLabel: startDate.add(i, 'day').format('YYYY-MM-DD'),
						dayIndex: i,
						dayNumber: i + 1,
						checked: false,
						notes: '',
						blockColor: 'var(--color-bg)',
						hideEventsStyle: {
							pointerEvents: 'auto',
						},
						weekDay: startDate.add(i, 'day').day(),
					}
				: {
						dayIndex: i,
						dayNumber: i + 1,
						dayLabel: startDate.add(i, 'day').format('YYYY-MM-DD'),
						amount: 0,
						notes: '',
						blockColor: 'var(--color-bg)',
						hideEventsStyle: {
							pointerEvents: 'auto',
						},
						weekDay: startDate.add(i, 'day').day(),
					},
	);

	// If the days are not being generated for the first time, we keep the existing
	// days and only add new ones if necessary.
	if (!isCreation) {
		// 1. Filter the years that 12M include, almost always the current and previous year(e.g., 2026 && 2025).
		const includedYears = tracker.years.filter(
			(y) =>
				startDate.year() === y.label ||
				startDate.add(1, 'year').year() === y.label,
		);

		// 2. Store the days of both years into a flat mapped array.
		const existingDays = includedYears?.flatMap((iy) => iy.days);

		// console.log('🔥 those are the existing days', existingDays);

		if (existingDays) {
			newDays = newDays.map((day, i) => {
				let dayToReturn = day;
				const dayThatAlreadyExists = existingDays?.find(
					(existingDay) => existingDay.dayLabel === day.dayLabel,
				);

				if (dayThatAlreadyExists) {
					dayToReturn = dayThatAlreadyExists;
				}

				return dayToReturn;
			});
		}
	}

	// console.log('👍 startDate', startDate);
	// console.log('🥶 array length: ', today.diff(startDate, 'day') + 1);
	// console.log('😎 Last day of `newDays`: ', newDays[newDays?.length - 1]);
	return newDays;
}
