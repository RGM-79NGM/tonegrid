import dayjs from 'dayjs';

export const AmountTrackerAnalytics = ({ tracker, selectedYear }) => {
	const today = dayjs().format('YYYY-MM-DD');

	// Tracker info
	const totalEntries = selectedYear.days.filter((d) => d.amount > 0);
	const todaysAmount = selectedYear.days.find(
		(d) => d.dayLabel === today,
	).amount;
	const totalAmount = calculateTotal();
	const averageAmount = totalAmount / totalEntries.length;

	const streaks = calculateStreakInfo();
	const currentStreak = findCurrentStreak();
	const longestStreak = findLongestStreak();

	// Messages
	// const totalEntriesMessage = `Total entries ${
	// 	totalEntries.length === 1
	// 		? `${String(totalEntries.length).padStart(2, '0')} day`
	// 		: `${String(totalEntries.length).padStart(2, '0')} days`
	// }`;
	// const currentStreakMessage = `Current Streak: ${currentStreak === 0 ? 0 : String(currentStreak).padStart(2, '0')} ${currentStreak === 1 ? 'day' : 'days'}`;
	// const longestStreakMessage = `Longest Streak: ${longestStreak === 0 ? 0 : String(longestStreak).padStart(2, '0')} ${longestStreak === 1 ? 'day' : 'days'}`;

	// console.log('♦  totalEntries ', totalEntries);
	// console.log('♦  streaks ', streaks);
	// console.log('♦  longest streak ', longestStreak);
	// console.log('♦  current streak ', currentStreak);

	function calculateTotal() {
		let sum = 0;
		sum = selectedYear.days.reduce((acc, d) => acc + Number(d.amount), 0);

		return sum;
	}

	function findCurrentStreak() {
		const yesterday = dayjs().subtract(1, 'day').format('YYYY-MM-DD');
		const today = dayjs().format('YYYY-MM-DD');

		const currentStreak =
			streaks.find((str) =>
				str.days.some((d) => d === today || d === yesterday),
			)?.days?.length || 0;

		return currentStreak;
	}

	function findLongestStreak() {
		let longest = 0;

		for (let x = 0; x < streaks.length; x++) {
			if (longest === 0) {
				longest = streaks[x].days.length;
			} else if (longest < streaks[x].days.length) {
				longest = streaks[x].days.length;
			}
		}

		return longest;
	}

	function calculateStreakInfo() {
		let streaks = [];

		for (let x = 0; x < totalEntries.length; x++) {
			const dayWithAmount = totalEntries[x]?.dayLabel;
			const isAlreadyInSomeStreak = streaks.some((st) =>
				st.days.some((d) => d === dayWithAmount),
			);

			// console.log(
			// 	`Is ${dayWithAmount} already in some streak: `,
			// 	isAlreadyInSomeStreak,
			// );

			if (isAlreadyInSomeStreak) {
				continue;
			}

			if (streaks.length === 0) {
				streaks = [{ days: [dayWithAmount] }];
			} else {
				streaks.map((streak, streakIndex) => {
					// Keep track if the dayWithAmount wasn't +1d or -1d of any day inside any streak.
					// If that's the case, create a new streak. It's not just because it wasn't +1d or -1d in a specific streak like the first, that it needs to create a new streak object.
					// Sometimes it can be inside the second one.
					let isInsideAnyStreak = false;

					streak.days.map((sd, i) => {
						const isBeforeTheDay = dayjs(sd).isSame(
							dayjs(dayWithAmount).add(1, 'day'),
							'day',
						);
						const isAfterTheDay = dayjs(sd).isSame(
							dayjs(dayWithAmount).subtract(1, 'day'),
							'day',
						);

						if (isBeforeTheDay) {
							isInsideAnyStreak = true;
							// console.log(`${dayWithAmount} is before ${sd}? `, isBeforeTheDay);
							streaks[streakIndex].days.splice(
								i === 0 ? 0 : i - 1,
								0,
								dayWithAmount,
							);
						} else if (isAfterTheDay) {
							isInsideAnyStreak = true;
							// console.log(`${dayWithAmount} is after ${sd}? `, isAfterTheDay);
							streaks[streakIndex].days.splice(i + 1, 0, dayWithAmount);
						}
						//       else {
						// 	console.log(
						// 		'creating a new streak object for: ',
						// 		dayWithAmount,
						// 		' because it is not before or after ',
						// 		sd,
						// 	);
						// 	// Finally if the day is not one day before or after all the days inside some streak, create a new streak with that day
						// 	streaks = [...streaks, { days: [dayWithAmount] }];
						// }
					});

					// If it's the last iteration and it still didn't find a day that dayWithAmount is +1d or -1d, then create a new streak.
					// Only after it iterates through all of them
					if (streakIndex === streaks.length - 1 && !isInsideAnyStreak) {
						streaks = [...streaks, { days: [dayWithAmount] }];
					}
				});
			}
		}
		// console.log('totalEntries: ', totalEntries);
		// console.log('streaks: ', streaks);

		return streaks;
	}

	return (
		<div className='flex w-full flex-col p-2 text-[13px] leading-tight max-[580px]:text-[9px] max-[650px]:text-[11px] max-[700px]:text-xs'>
			<span>Today: {`${todaysAmount} ${tracker.metric}`} </span>
			<span>
				Average:{' '}
				{averageAmount === 0 ? 0 : averageAmount.toFixed(2).padStart(5, '0')}
				{` ${tracker.metric}`}
			</span>
			<span>
				Current streak:{' '}
				{currentStreak === 0 ? 0 : String(currentStreak).padStart(2, '0')}
				{currentStreak === 1 ? ' day' : ' days'}
			</span>
			<span>
				Longest streak:{' '}
				{longestStreak === 0 ? 0 : String(longestStreak).padStart(2, '0')}
				{longestStreak === 1 ? ' day' : ' days'}
			</span>
			<span>
				Total:{' '}
				{`${totalAmount === 0 ? 0 : String(totalAmount).padStart(2, '0')} ${tracker.metric} `}
			</span>
		</div>
	);
};
