import dayjs from 'dayjs';
import { useRef, useState } from 'react';
import { useEffect } from 'react';
import { themes } from '../../constants/themes.ts';

export const AddEntryModal = ({
	showModal,
	hideModal,
	selectedTracker,
	trackers,
	setTrackers,
	selectedDay,
	setSelectedDay,
	selectedYear,
}: any) => {
	const [trueOriginalDay, setTrueOriginalDay] = useState(selectedDay);
	const colorTheme = selectedTracker
		? themes[selectedTracker.colorTheme]
		: themes.terminal;

	function calculateBlockColor(someDay: any, completeTracker: any) {
		if (completeTracker.type === 1) {
			let squareColor: any;

			if (someDay.dayNumber === null) {
				squareColor = 'transparent';
			} else if (Number(someDay.amount) <= 0) {
				squareColor = 'var(--color-bg)';
			} else if (!completeTracker.level4) {
				squareColor = colorTheme.block4;
			} else if (
				someDay.amount <= completeTracker.level4 &&
				someDay.amount > completeTracker.level3
			) {
				squareColor = colorTheme.block4;
			} else if (
				someDay.amount <= completeTracker.level3 &&
				someDay.amount > completeTracker.level2
			) {
				squareColor = colorTheme.block3;
			} else if (
				someDay.amount <= completeTracker.level2 &&
				someDay.amount > completeTracker.level1
			) {
				squareColor = colorTheme.block2;
			} else if (
				someDay.amount <= completeTracker.level1 &&
				someDay.amount > 0
			) {
				squareColor = colorTheme.block1;
			} else {
				squareColor = 'var(--color-bg)';
			}
			return squareColor;
		}
	}

	function handleSaveBinaryDay() {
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

	function handleSaveAmountDay() {
		const currentYear = dayjs().year();
		const yearOfTheSelectedDay = dayjs(selectedDay?.dayLabel).year();

		const twelveMonthsYearDays = selectedTracker?.years?.find(
			(y) => y.label === '12M',
		)?.days;

		// the ordinary year to update is found if the year.label === dayjs(selectedDay.dayLabel).year();
		// For the 12M year/layout since it includes 2 years, we need to check if selectedDay's year is equal to
		// one the two years within the 12M year.
		const twelveMonthsYears = [];

		const yearOfTheFirstDayOf12Months = dayjs(
			twelveMonthsYearDays[0].dayLabel,
		).format('YYYY');

		console.log(
			'👍 last day of the 12 months year: ',
			twelveMonthsYearDays[twelveMonthsYearDays?.length - 1],
		);

		const yearOfTheLastDayOf12Months = dayjs(
			twelveMonthsYearDays[twelveMonthsYearDays?.length - 1].dayLabel,
		).format('YYYY');

		if (yearOfTheFirstDayOf12Months !== yearOfTheLastDayOf12Months) {
			twelveMonthsYears.push(
				yearOfTheFirstDayOf12Months,
				yearOfTheLastDayOf12Months,
			);
		} else {
			twelveMonthsYearDays.push(yearOfTheLastDayOf12Months);
		}

		// If the year of the selected day is not included in the twelveMonthsYears, then don't include the
		// year/layout `12M` in the yearsToUpdateArray, it will only include the ordinary year of the selectedDay(e.g. 2026)
		let yearsToUpdate = [String(yearOfTheSelectedDay)];

		// For the 12M layout check the first day inside it, since it's the oldest day,
		// and collect the year of that day. Also get the year of the last day inside it. Which is today.
		//

		console.log('🔥 twelveMonthsYears: ', twelveMonthsYears);
		console.log('🔥 yearOfTheSelectedDay: ', yearOfTheSelectedDay);

		for (let x = 0; x <= twelveMonthsYears.length; x++) {
			if (twelveMonthsYearDays[x] === yearOfTheSelectedDay) {
				yearsToUpdate = [...yearsToUpdate, '12M'];
			}
		}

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

				const average = daysWithAmount?.length
					? sum / daysWithAmount?.length
					: 0;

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

	function handleRemoveBinaryDay() {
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

	function handleRemoveAmountDay() {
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

	useEffect(() => {
		if (!showModal) return;

		const handleKeyDown = (e: KeyboardEvent) => {
			if (e.key === 'Escape') {
				if (e.key === 'Escape') {
					hideModal();
				}
			}
		};

		window.addEventListener('keydown', handleKeyDown);
		return () => window.removeEventListener('keydown', handleKeyDown);
	}, [showModal, hideModal]);

	useEffect(() => {
		if (showModal) setTrueOriginalDay(selectedDay);
	}, [showModal, selectedDay?.dayLabel]);

	return (
		<div
			className={`fixed inset-0 z-10 flex items-center justify-center ${!showModal ? 'pointer-events-none invisible opacity-0' : 'visible bg-black/60 opacity-100'}`}
		>
			<div
				className={`${showModal ? 'visible min-w-130 translate-y-5 opacity-100' : '-translate-y-5 pointer-events-none invisible h-0 overflow-hidden opacity-0'} absolute z-20 flex flex-col gap-3 rounded-sm border border-white/20 bg-bg2 p-4 transition duration-400`}
			>
				{showModal && selectedDay && (
					<>
						<div className='grid grid-cols-[auto_1fr_auto] items-center gap-2'>
							<div
								style={{ backgroundColor: colorTheme?.highlight }}
								className='size-3 rounded-xs'
							/>
							<span className='wrap-anywhere font-semibold text-lg'>
								{selectedTracker?.name || '-'}
							</span>
							<button
								type='button'
								onClick={() => hideModal()}
								className='hover:-translate-y-0.5 cursor-pointer rounded-md bg-white/10 px-0.75 py-px font-semibold text-sm transition duration-150'
							>
								Esc
							</button>
						</div>

						<div className='flex flex-col gap-2 px-2 pt-3'>
							<div className='flex items-center gap-5 '>
								<div className='mr-2 font-normal'>Date:</div>
								<div className=''>
									{dayjs(selectedDay?.dayLabel).format('MMMM DD, YYYY - ddd')}
								</div>
							</div>

							{selectedTracker?.type === 1 && (
								<div className='flex items-center gap-5'>
									<div className='mr-0 font-normal'>
										{selectedTracker?.metric}:
									</div>

									<div className='rounded-md p-3'>
										<input
											type='number'
											min='0'
											onKeyDown={(e) => {
												if (['-', '+', 'e', 'E'].includes(e.key))
													e.preventDefault();
											}}
											value={selectedDay.amount}
											onChange={(e) => {
												const value = e.target.value;
												if (value !== '' && Number(value) < 0) return;
												setSelectedDay((prev) => ({ ...prev, amount: value }));
											}}
											placeholder={`Today's amount of ${selectedTracker?.metric || '-'}`}
											className='w-full resize-none outline-0 [-moz-appearance:textfield] [&::-webkit-inner-spin-button]:m-0 [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:m-0 [&::-webkit-outer-spin-button]:appearance-none'
										/>
									</div>
								</div>
							)}

							<div className=''>
								<h3>Notes:</h3>
								<div className='mt-2 p-3'>
									<textarea
										value={selectedDay?.notes}
										onChange={(e) =>
											setSelectedDay((prev) => ({
												...prev,
												notes: e.target.value,
											}))
										}
										rows={5}
										placeholder={`Today's notes...`}
										className='w-full resize-none outline-0'
									/>
								</div>
							</div>

							{/* Buttons */}
							<div className='flex w-full justify-end px-4'>
								<div className='flex gap-5'>
									{(selectedDay?.checked || selectedDay?.amount > 0) && (
										<button
											onClick={() => {
												if (selectedTracker.type === 0) {
													handleRemoveBinaryDay();
												} else {
													handleRemoveAmountDay();
												}
											}}
											type='button'
											className='cursor-pointer rounded-[5px] bg-red-500 px-5 py-2 font-semibold transition duration-150 hover:brightness-90'
										>
											Remove entry
										</button>
									)}
									<button
										onClick={() => {
											if (selectedTracker.type === 0) {
												handleSaveBinaryDay();
											} else {
												handleSaveAmountDay();
											}
										}}
										type='button'
										className='cursor-pointer rounded-[5px] bg-emerald-600 px-5 py-2 font-semibold transition duration-150 hover:brightness-105'
									>
										{selectedTracker.type === 0
											? selectedDay.checked
												? 'Save'
												: 'Complete'
											: 'Save'}
									</button>
								</div>
							</div>
						</div>
					</>
				)}
			</div>
		</div>
	);
};
