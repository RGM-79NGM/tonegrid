export function calculateTotalAmount(tracker, selectedYear) {
	if (tracker.type !== 1) return 0;

	const days = selectedYear.days;
	const amounts = days.filter((d) => d.amount > 0).map((fd) => fd.amount);

	const sum = amounts.reduce((acc, amount) => {
		return acc + Number(amount);
	}, 0);

	return sum;
}
