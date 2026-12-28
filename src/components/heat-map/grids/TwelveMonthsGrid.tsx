import dayjs from 'dayjs';
import { Fragment } from 'react/jsx-runtime';
import { generate12MDays } from '../../../calculations/generateHabitDays';
import { returnColorTheme } from '../../../constants/themes';
import { Square } from '../Square';

const TOTAL_WEEKS = 53;
const DAYS_PER_WEEK = 7;
// Tooltips are ~300px wide; on the outer columns, anchor them to the square's
// edge instead of centering so they don't overflow the page horizontally.
const TOOLTIP_EDGE_COLUMNS = 12;

export const TwelveMonthsGrid = ({
	tracker,
	selectedYear,
	setSelectedTracker,
	setSelectedDay,
	setShowModal,
}) => {
	const today = dayjs().format('YYYY-MM-DD');
	// console.log('🔥 loaded!!! 😭');
	// console.log('🥶 this is the selectedYear: ', selectedYear);

	const selectedYearDays = tracker.years.find(
		(ty) => ty.label === selectedYear.label,
	).days;

	// If
	if (selectedYearDays[selectedYearDays.length - 1].dayLabel !== today) {
		selectedYear = { ...selectedYear, days: generate12MDays(tracker?.type) };
	}

	const theme = returnColorTheme(tracker.colorTheme);

	const getTooltipAlign = (dayIndex: number) => {
		const column = Math.floor(dayIndex / DAYS_PER_WEEK);
		if (column < TOOLTIP_EDGE_COLUMNS) return 'left';
		if (column >= TOTAL_WEEKS - TOOLTIP_EDGE_COLUMNS) return 'right';
		return 'center';
	};

	return (
		<div className='grid grid-flow-col grid-cols-[repeat(53,var(--cell-size))] grid-rows-[repeat(7,var(--cell-size))] justify-center p-1 [--cell-size:12px] min-[450px]:gap-0.5 min-[450px]:[--cell-size:6px] sm:gap-0.5 sm:[--cell-size:9px] md:gap-0.5 md:[--cell-size:11px] lg:gap-0.75 lg:[--cell-size:15px] xl:gap-1 xl:[--cell-size:15px]'>
			{selectedYearDays?.map((day: any, i: any) => {
				return (
					<Fragment key={`${day.dayLabel}-i`}>
						<Square
							day={day}
							tracker={tracker}
							theme={theme}
							setSelectedTracker={setSelectedTracker}
							setSelectedDay={setSelectedDay}
							setShowModal={setShowModal}
							tooltipAlign={getTooltipAlign(i)}
						/>
					</Fragment>
				);
			})}
		</div>
	);
};
