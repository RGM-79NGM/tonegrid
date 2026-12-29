export function calculateTotalDays(year) {
	// console.log(' 😈 year: ', year);
	const totalDays = year.days.filter((d) => d.checked === true).length;
	return totalDays;
}
