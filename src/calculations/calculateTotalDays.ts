export function calculateTotalDays(tracker) {
	const totalDays = tracker.days.filter((d) => d.checked === true).length;
	return totalDays;
}
