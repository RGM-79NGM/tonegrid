import { themes } from '../constants/themes';

export function calculateBlockColor(someDay: any, completeTracker: any) {
	const colorTheme = completeTracker
		? themes[completeTracker.colorTheme]
		: themes.terminal;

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
		} else if (someDay.amount <= completeTracker.level1 && someDay.amount > 0) {
			squareColor = colorTheme.block1;
		} else {
			squareColor = 'var(--color-bg)';
		}
		return squareColor;
	}
}
