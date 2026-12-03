import dayjs from 'dayjs';

export const CheckboxTrackerAnalytics = ({ tracker }) => {
	// Tracker info
	const totalEntries = tracker.days.filter((d) => d.checked);
	const streaks = calculateStreakInfo();
	const longestStreak = findLongestStreak();
	const currentStreak = findCurrentStreak();

	// Messages
	const totalEntriesMessage = `Total entries ${
		totalEntries.length === 1
			? `${String(totalEntries.length).padStart(2, '0')} day`
			: `${String(totalEntries.length).padStart(2, '0')} days`
	}`;

	const currentStreakMessage = `Current Streak: ${currentStreak === 0 ? 0 : String(currentStreak).padStart(2, '0')} ${currentStreak === 1 ? 'day' : 'days'}`;
	const longestStreakMessage = `Longest Streak: ${longestStreak === 0 ? 0 : String(longestStreak).padStart(2, '0')} ${longestStreak === 1 ? 'day' : 'days'}`;

	// console.log('♦  totalEntries ', totalEntries);
	// console.log('♦  streaks ', streaks);
	// console.log('♦  longest streak ', longestStreak);
	// console.log('♦  current streak ', currentStreak);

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
			const checkedDay = totalEntries[x].dayLabel;

			if (streaks.length === 0) {
				streaks = [{ days: [checkedDay] }];
			} else {
				streaks.map((str, streakIndex) => {
					str.days.map((sd, i) => {
						const isBeforeTheDay = dayjs(sd).isBefore(checkedDay);
						const isAfterTheDay = dayjs(sd).isAfter(checkedDay);

						if (isBeforeTheDay) {
							streaks[streakIndex].days.splice(i - 1, 0, checkedDay);
						} else if (isAfterTheDay) {
							streaks[streakIndex].days.splice(i + 1, 0, checkedDay);
						}
					});
				});
			}
		}

		return streaks;
	}

	return (
		<div className='flex w-full flex-col p-2 text-[13px] leading-tight max-[580px]:text-[9px] max-[650px]:text-[11px] max-[890px]:text-[12px]'>
			<span>{currentStreakMessage}</span>
			<span>{longestStreakMessage}</span>
			<span>{totalEntriesMessage}</span>
		</div>
	);
};
