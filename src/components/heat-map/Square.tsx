import { ToolTip } from '../ToolTip';

const TOOLTIP_ALIGN_CLASSES = {
	left: '-left-3',
	center: '',
	right: '-right-3',
};

export const Square = ({
	day,
	tracker,
	theme,
	setSelectedTracker,
	setSelectedDay,
	setShowModal,
	tooltipAlign = 'center',
}) => {
	const tooltip = (
		<div
			className={`pointer-events-none invisible absolute -top-15 z-20 h-20 translate-y-1.5 p-3 opacity-0 transition delay-300 duration-400 ease-in-out group-hover:visible group-hover:-translate-y-1.5 group-hover:opacity-100 ${TOOLTIP_ALIGN_CLASSES[tooltipAlign]}`}
		>
			<ToolTip tracker={tracker} day={day} align={tooltipAlign} />
		</div>
	);

	if (tracker.type === 1) {
		return (
			<button
				type='button'
				onClick={() => {
					setSelectedTracker(tracker);
					setSelectedDay(day);
					setShowModal(true);
				}}
				style={{
					backgroundColor: day.blockColor,
					...day.hideEventsStyle,
				}}
				className='group relative flex cursor-pointer items-center justify-center rounded-sm border-2 border-transparent text-xs text-white hover:border-white min-[450px]:rounded-[1.7px] xl:rounded-[3.2px]'
			>
				{/* {day?.dayNumber === null ? '' : day?.dayNumber + 1} */}
				{tooltip}
			</button>
		);
	}

	if (tracker.type === 0) {
		return (
			<button
				type='button'
				onClick={() => {
					setSelectedTracker(tracker);
					setSelectedDay(day);
					setShowModal(true);
				}}
				style={{
					pointerEvents: day.dayNumber === null ? 'none' : 'auto',
					backgroundColor:
						day.dayNumber === null
							? 'transparent'
							: day?.checked
								? theme?.highlight
								: 'var(--color-bg)',
				}}
				className='group relative flex cursor-pointer items-center justify-center rounded-sm border-2 border-transparent text-xs text-white hover:border-white min-[450px]:rounded-[1.7px] xl:rounded-[3.2px]'
			>
				{tooltip}
			</button>
		);
	}
};
