import dayjs from 'dayjs';
import { calculateBlockColor } from './calculateBlockColor';

// -------------------------
// Amount day entry
// -------------------------
export function handleSaveAmountDay({
	selectedDay,
	selectedYear,
	selectedTracker,
	trueOriginalDay,
	trackers,
	setTrackers,
	hideModal,
}) {
	// console.log('selectedDay: ', selectedDay);
	// console.log('selectedTracker: ', selectedTracker);
	// console.log('trueOriginalDay: ', trueOriginalDay);

	// The ordinary year to update is found if the year.label === dayjs(selectedDay.dayLabel).year();
	const yearOfTheSelectedDay = String(dayjs(selectedDay?.dayLabel).year());

	// For the 12M year/layout since it includes 2 years, we need to check if selectedDay's year is equal to
	// one the two years within the 12M year.
	const yearsOf12M = [];

	const twelveMonthsYearDays = selectedTracker?.years?.find(
		(y) => y.label === '12M',
	)?.days;

	// Get the year of the first day inside it.
	const yearOfTheFirstDayOf12Months = String(
		dayjs(twelveMonthsYearDays[0].dayLabel).format('YYYY') || 0,
	);

	// Get the year of the last day inside 12M(Which is always today).
	const yearOfTheLastDayOf12Months = String(
		dayjs(
			twelveMonthsYearDays[twelveMonthsYearDays?.length - 1].dayLabel,
		).format('YYYY') || 0,
	);

	// Store the years that the 12M layout covers.
	if (yearOfTheFirstDayOf12Months !== yearOfTheLastDayOf12Months) {
		console.log('first day of 12M is different from last day of 12M');

		yearsOf12M.push(yearOfTheFirstDayOf12Months, yearOfTheLastDayOf12Months);
	} else {
		yearsOf12M.push(yearOfTheLastDayOf12Months);
	}

	// console.log('yearOfTheFirstDayOf12Months: ', yearOfTheFirstDayOf12Months);
	// console.log('yearOfThelastDayOf12Months: ', yearOfTheLastDayOf12Months);
	// console.log('📌 yearsOf12M: ', yearsOf12M);
	// console.log('🔥 yearOfTheSelectedDay: ', yearOfTheSelectedDay);

	// return;

	// If the year of the selected day is not included in the twelveMonthsYears, then
	// don't include the year/layout `12M` in the yearsToUpdateArray, it will only
	// include the ordinary year of the selectedDay(e.g. 2026).
	let yearsToUpdate = [String(yearOfTheSelectedDay)];

	for (let x = 0; x < yearsOf12M.length; x++) {
		const isTheYearsEqual = yearsOf12M[x] === yearOfTheSelectedDay;

		console.log('yearsOf12M: ', yearsOf12M);
		console.log('current year being analyzed: ', yearsOf12M[x]);
		console.log('this is the yearOfTheSelectedDay: ', yearOfTheSelectedDay);
		console.log('isTheYearEqual? ', isTheYearsEqual);

		if (String(yearsOf12M[x]) === yearOfTheSelectedDay) {
			yearsToUpdate = [...yearsToUpdate, '12M'];
		}
	}

	console.log('• yearsToUpdate: ', yearsToUpdate);

	// return;

	let updatedTracker = {
		...selectedTracker,
		// Update the days of the included years(e.g. '2026', '12M').
		years: selectedTracker.years.map((year: any) =>
			yearsToUpdate.includes(year?.label)
				? {
						...year,
						days: year.days.map((day) =>
							day.dayLabel === selectedDay.dayLabel
								? { ...day, amount: Number(selectedDay?.amount || 0) }
								: day,
						),
					}
				: year,
		),
	};

	if (selectedDay.amount !== trueOriginalDay?.amount) {
		// Re-calculate the average amount and other analytics of each year that needs an update.

		for (let x = 0; x <= yearsToUpdate.length; x++) {
			console.log('📌 Those are the yearsToUpdate: ', yearsToUpdate);
			console.log('📌 updatedTracker: ', updatedTracker);

			let yearBeingUpdated = updatedTracker?.years.find(
				(y) => y.label === yearsToUpdate[x],
			);

			const daysWithAmount = yearBeingUpdated?.days
				.filter((d) => d.amount > 0)
				.map((dwa) => Number(dwa.amount));

			console.log('🥶 yearBeingUpdate: ', yearBeingUpdated);
			console.log('🥶 daysWithAmount', daysWithAmount);

			// Calculate the amount levels
			let maximum = 0;

			// 1. Find the maximum
			daysWithAmount?.map((d) => {
				if (maximum === 0) {
					maximum = Number(d);
				} else if (maximum < d) {
					maximum = Number(d);
				}
			});

			// 2. Define 4 levels 25% over the maxium, in decreasing order
			const level4 = maximum; // 100%
			const level3 = maximum * (75 / 100); // 75%
			const level2 = maximum * (50 / 100); // 50%
			const level1 = maximum * (25 / 100); // 25%

			const sum = daysWithAmount?.reduce((acc, amount) => {
				return acc + Number(amount);
			}, 0);

			console.log('sum: ', sum);

			const average = daysWithAmount?.length ? sum / daysWithAmount?.length : 0;

			// 3. Pass it to the specific year
			yearBeingUpdated = {
				...yearBeingUpdated,
				analytics: {
					average,
					level4,
					level3,
					level2,
					level1,
				},
			};

			// 4. Calculate the the block color for each day of the updated years
			updatedTracker = {
				...updatedTracker,
				years: updatedTracker.years.map((year) =>
					year.label === yearBeingUpdated.label
						? {
								...year,
								days: year.days.map((d) => ({
									...d,
									blockColor: calculateBlockColor(d, updatedTracker),
								})),
							}
						: year,
				),
			};
		}
	}

	// Save the update tracker together with the other in the localStorage and state.
	const updatedTrackers = trackers.map((trk: any) => {
		let trackerToReturn: any;

		if (trk.id === selectedTracker.id) {
			trackerToReturn = updatedTracker;
		} else {
			trackerToReturn = trk;
		}

		return trackerToReturn;
	});

	setTrackers(updatedTrackers);
	localStorage.setItem('trackers', JSON.stringify(updatedTrackers));
	hideModal(false);
}

// Remove entry
export function handleRemoveAmountDay({
	selectedTracker,
	selectedDay,
	setTrackers,
	hideModal,
	trackers,
}) {
	let updatedTracker = {
		...selectedTracker,
		days: selectedTracker.days.map((d: any) =>
			d.dayLabel !== selectedDay.dayLabel
				? d
				: { ...selectedDay, amount: 0, notes: '' },
		),
	};

	// Re-calculate the average amount, excluding the selectedDay amount
	const daysWithAmount = selectedTracker.days
		.filter((d) => d.amount > 0 && d.dayLabel !== selectedDay?.dayLabel)
		.map((dwa) => Number(dwa.amount));

	// Calculate the amount levels
	let maximum = 0;

	// 1. Find the maximum
	daysWithAmount.map((d) => {
		if (maximum === 0) {
			maximum = Number(d);
		} else if (maximum < d) {
			maximum = Number(d);
		}
	});

	// 2. Define 4 levels 25% over the maxium, in decreasing order
	const level4 = maximum; // 100%
	const level3 = maximum * (75 / 100); // 75%
	const level2 = maximum * (50 / 100); // 50%
	const level1 = maximum * (25 / 100); // 25%

	const sum = daysWithAmount.reduce((acc, amount) => {
		return acc + Number(amount);
	}, 0);

	const average = daysWithAmount.length ? sum / daysWithAmount.length : 0;

	// 3. Pass it to the tracker
	updatedTracker = {
		...updatedTracker,
		average,
		level4,
		level3,
		level2,
		level1,
	};

	updatedTracker = {
		...updatedTracker,
		days: updatedTracker.days.map((d) => ({
			...d,
			blockColor: calculateBlockColor(d, updatedTracker),
		})),
	};

	const updatedTrackers = trackers.map((trk: any) => {
		let trackerToReturn: any;

		if (trk.id === selectedTracker.id) {
			trackerToReturn = updatedTracker;
		} else {
			trackerToReturn = trk;
		}

		return trackerToReturn;
	});

	setTrackers(updatedTrackers);
	localStorage.setItem('trackers', JSON.stringify(updatedTrackers));
	hideModal(false);
}

// -------------------------
// Checkbox day entry
// -------------------------

// Add entry
export function handleSaveBinaryDay({
	selectedTracker,
	selectedYear,
	selectedDay,
	trackers,
	setTrackers,
	hideModal,
}) {
	console.log('🔥 save binary entry called');
	const updatedTracker = {
		...selectedTracker,
		// Map through the years and add the new entry day to both a normal
		// year like (2026, 2025) and also the 12M year.
		years: selectedTracker.years?.map((y) =>
			y.label === selectedYear.label || y.label === '12M'
				? {
						...y,
						days: y.days?.map((day) =>
							day.dayLabel !== selectedDay.dayLabel
								? day
								: { ...selectedDay, checked: true },
						),
					}
				: y,
		),
	};

	const updatedTrackers = trackers.map((trk: any) => {
		let trackerToReturn: any;

		if (trk.id === selectedTracker.id) {
			trackerToReturn = updatedTracker;
		} else {
			trackerToReturn = trk;
		}

		return trackerToReturn;
	});

	setTrackers(updatedTrackers);
	localStorage.setItem('trackers', JSON.stringify(updatedTrackers));
	hideModal(false);
}

// Remove entry
export function handleRemoveBinaryDay({
	selectedTracker,
	selectedDay,
	trackers,
	setTrackers,
	hideModal,
}) {
	const updatedTracker = {
		...selectedTracker,
		days: selectedTracker.days.map((d: any) =>
			d.dayLabel !== selectedDay.dayLabel
				? d
				: { ...selectedDay, checked: false, notes: '' },
		),
	};

	const updatedTrackers = trackers.map((trk: any) => {
		let trackerToReturn: any;

		if (trk.id === selectedTracker.id) {
			trackerToReturn = updatedTracker;
		} else {
			trackerToReturn = trk;
		}

		return trackerToReturn;
	});

	setTrackers(updatedTrackers);
	localStorage.setItem('trackers', JSON.stringify(updatedTrackers));
	hideModal(false);
}
