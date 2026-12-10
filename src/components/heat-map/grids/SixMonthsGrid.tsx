import dayjs from 'dayjs';
import { Fragment } from 'react/jsx-runtime';
import { returnColorTheme } from '../../../constants/themes';
import { Square } from '../Square';
const TOTAL_WEEKS = 27;
const DAYS_PER_WEEK = 7; // 182
// Tooltips are ~300px wide; on the outer columns, anchor them to the square's
// edge instead of centering so they don't overflow the page horizontally.
const TOOLTIP_EDGE_COLUMNS = 12;

export const SixMonthsGrid = ({
	tracker,
	setSelectedTracker,
	setSelectedDay,
	setShowModal,
}) => {
	const theme = returnColorTheme(tracker.colorTheme);

	const getTooltipAlign = (dayIndex: number) => {
		const column = Math.floor(dayIndex / DAYS_PER_WEEK);
		if (column < TOOLTIP_EDGE_COLUMNS) return 'left';
		if (column >= TOTAL_WEEKS - TOOLTIP_EDGE_COLUMNS) return 'right';
		return 'center';
	};

	const todayDate = dayjs().format('YYYY-MM-DD');
	const todayIndexInTracker = tracker.days.find(
		(td) => td.dayLabel === todayDate,
	).dayIndex;
	console.log('x', todayIndexInTracker);

	const limitDay = todayIndexInTracker - 182;

	const filteredDays = tracker.days.filter(
		(_, i) => i <= todayIndexInTracker && i > limitDay,
	);

	return (
		<div className='grid grid-flow-col grid-cols-[repeat(27,var(--cell-size))] grid-rows-[repeat(7,var(--cell-size))] justify-center p-1 [--cell-size:12px] sm:gap-0.5 md:gap-0.5 lg:gap-0.75 xl:gap-1 min-[450px]:gap-0.5 sm:[--cell-size:9px] md:[--cell-size:11px] lg:[--cell-size:15px] xl:[--cell-size:15px] min-[450px]:[--cell-size:6px]'>
			{filteredDays?.map((day: any, i: any) => {
				return (
					<Fragment key={day.dayIndex}>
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
