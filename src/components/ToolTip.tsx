import dayjs from 'dayjs';

export const ToolTip = ({ tracker, day }: any) => {
	const today = dayjs().format('YYYY-MM-DD');
	const formattedDate =
		today === day?.dayLabel
			? 'today'
			: `on ${dayjs(day?.dayLabel).format('MMMM DD, YYYY')}`;

	return (
		<div className='relative z-20 rounded-xs bg-black px-2 py-1 font-semibold text-base'>
			{/* For binary trackers*/}
			{tracker?.type === 0 ? (
				<div className='flex flex-col gap-1'>
					<div>{day?.checked ? 'Done' : '-'}</div>
					{/* <div>{day?.dayLabel}</div> */}

					{dayjs(day?.dayLabel).format('MMMM DD, YYYY')}
				</div>
			) : (
				/* For amount trackers*/
				<div className='whitespace-nowrap'>
					<div>{`${day?.amount} ${tracker?.metric} ${formattedDate}`}</div>
				</div>
			)}

			<div className='-bottom-2 absolute left-0 z-10 flex w-full justify-center bg-transparent'>
				<div className='z-10 size-4 rotate-45 bg-black p-2' />
			</div>
		</div>
	);
};
