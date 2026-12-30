import dayjs from 'dayjs';

const totalDays = Array.from({ length: 371 }, (_, i) => i); // 0 -> 370 = 371

export function createTrackerYear(tracker, yearToCreate) {
	if (!tracker || !yearToCreate) return;

	let yearToReturn = {};

	if (tracker.type === 0) {
		yearToReturn = {
			label: String(yearToCreate),
			days: generateBinaryTrackerDays(yearToCreate),
		};
	} else if (tracker.type === 1) {
		yearToReturn = {
			label: String(yearToCreate),
			days: generateAmountTrackerDays(yearToCreate),
		};
	}

	return yearToReturn;
}

export function generateBinaryTrackerDays(yearToCreate) {
	const firstWeekDay = new Date(yearToCreate, 0, 1).getDay(); // week day number e,g: 4

	const daysNotIncluded = returnExcludedDays(yearToCreate);
	const habitDays = Array.from({ length: 371 }, (_, i) => i).map((_, i) => {
		const isNotIncluded = daysNotIncluded.includes(i);

		return {
			dayIndex: i,
			dayNumber: isNotIncluded ? null : i - firstWeekDay,
			dayLabel: isNotIncluded
				? null
				: dayjs(`${yearToCreate}-01-01`)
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

export function generateAmountTrackerDays(yearToCreate) {
	const firstWeekDay = new Date(yearToCreate, 0, 1).getDay(); // week day number e,g: 4

	const daysNotIncluded = returnExcludedDays(yearToCreate);
	const habitDays = Array.from({ length: 371 }, (_, i) => i).map((_, i) => {
		const isNotIncluded = daysNotIncluded.includes(i);

		return {
			dayIndex: i,
			dayNumber: isNotIncluded ? null : i - firstWeekDay,
			dayLabel: isNotIncluded
				? null
				: dayjs(`${yearToCreate}-01-01`)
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
export function returnExcludedDays(yearToCreate): any[] {
	const firstWeekDay = new Date(yearToCreate, 0, 1).getDay(); // week day number e,g: 4
	const lastWeekDay = new Date(yearToCreate, 11, 31).getDay(); // week day number e,g: 4

	let notIncludedDays = [];
	let u = totalDays.length - 1;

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

	return notIncludedDays;
}
