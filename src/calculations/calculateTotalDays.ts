export function calculateTotalDays(year) {
	const totalDays = year.days.filter((d) => d.checked === true).length;
	return totalDays;
}
