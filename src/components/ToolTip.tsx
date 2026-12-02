import dayjs from 'dayjs';

const ARROW_ALIGN_CLASSES = {
	left: 'justify-start',
	center: 'justify-center',
	right: 'justify-end',
};

export const ToolTip = ({ tracker, day, align = 'center' }: any) => {
	const today = dayjs().format('YYYY-MM-DD');
	const formattedDate =
		today === day?.dayLabel
			? 'today'
			: `on ${dayjs(day?.dayLabel).format('MMMM DD, YYYY')}`;

	return (
		<div className='relative z-20 rounded-xs bg-black px-2 py-1 font-semibold text-base'>
			{/* For binary trackers*/}
			{tracker?.type === 0 ? (
				<div className='whitespace-nowrap'>
					<div>{`${day?.checked ? 'Done' : 'No activity'} ${formattedDate}`}</div>
				</div>
			) : (
				/* For amount trackers*/
				<div className='whitespace-nowrap'>
					<div>{`${day?.amount} ${tracker?.metric} ${formattedDate}`}</div>
				</div>
			)}

			<div
				className={`-bottom-2 absolute left-0 z-10 flex w-full bg-transparent ${ARROW_ALIGN_CLASSES[align]}`}
			>
				<div className='z-10 size-4 rotate-45 bg-black p-2' />
			</div>
		</div>
	);
};
