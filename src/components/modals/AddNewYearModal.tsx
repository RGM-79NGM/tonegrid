import { Icon } from '@iconify/react';
import dayjs from 'dayjs';
import { useEffect, useState } from 'react';
import { createTrackerYear } from '../../calculations/generateTrackerYear';

export const AddNewYearModal = ({
	showModal,
	hideModal,
	selectedTracker,
	setSelectedTracker,
}) => {
	const [showDropDown, setShowDropDown] = useState(false);
	const [selectedYear, setSelectedYear] = useState(null);
	const trackerYears = selectedTracker?.years;

	const currentYear = dayjs().year();
	const years = Array.from(
		{ length: currentYear - 2000 + 1 },
		(_, i) => currentYear - i,
	).filter(
		(y) =>
			y !== currentYear &&
			!trackerYears.some((ty) => ty?.label === currentYear),
	);

	function handleSaveNewYear() {
		console.log('📌 handleSaveNewYear called');
		console.log('selectedYear: ', selectedYear);

		const newYear = createTrackerYear(selectedTracker, selectedYear);
		console.log('this is the newYear: ', newYear);

		setSelectedTracker((prev) => ({
			...prev,
			years: [...prev.years, newYear],
		}));
		hideModal();
	}

	useEffect(() => {
		setSelectedYear(null);
	}, [showModal]);

	return (
		<div
			className={`fixed inset-0 z-20 flex items-center justify-center ${!showModal ? 'pointer-events-none invisible opacity-0' : 'visible bg-black/60 pb-20 opacity-100'}`}
		>
			<div
				className={`${showModal ? 'visible min-w-110 translate-y-5 opacity-100' : 'pointer-events-none invisible h-0 -translate-y-5 overflow-hidden opacity-0'} bg-bg2 absolute z-20 flex flex-col justify-center gap-6 rounded-sm border border-white/20 px-5 pt-10 pb-6 transition duration-400`}
			>
				<div className='flex flex-col gap-10 px-5 pb-5'>
					<h1 className='font-nunito text-center text-2xl'>
						Select a new year to add
					</h1>

					<div>
						<div className='relative flex flex-col gap-2'>
							<button
								onClick={() => setShowDropDown((prev) => !prev)}
								type='button'
								className='flex cursor-pointer items-center justify-between gap-2 rounded-lg border border-white/20 py-3 pr-3 pl-5'
							>
								<div className='flex items-center gap-2 text-xs sm:text-[15px] lg:text-[16px]'>
									{selectedYear || 'Click to select a year'}
								</div>

								<Icon
									icon='mdi:keyboard-arrow-down'
									className='max-[600px]:size-3'
								/>
							</button>

							{/* Dropdown */}
							<ul
								onMouseDown={(e) => e.preventDefault()}
								className={`bg-bg2 absolute top-[105%] left-0 z-10 max-h-100 w-[90%] overflow-y-auto rounded-sm border border-white/20 p-2 transition-all duration-200 ${
									showDropDown
										? 'translate-y-0 opacity-100'
										: 'pointer-events-none -translate-y-2 opacity-0'
								}`}
							>
								{years.map((year) => (
									<li
										key={year}
										onKeyDown={() => {
											if (selectedYear !== year) {
												setSelectedYear(year);
											}
											setShowDropDown((prev) => !prev);
										}}
										onClick={() => {
											if (selectedYear !== year) {
												setSelectedYear(year);
											}
											setShowDropDown((prev) => !prev);
										}}
										className='hover:bg-bg flex cursor-pointer items-center gap-2 rounded-sm px-6 py-2 text-sm transition duration-150 max-sm:text-[11px]'
									>
										{year || '-'}
									</li>
								))}
							</ul>
						</div>
					</div>

					<div className='grid grid-cols-2 justify-center gap-5'>
						<button
							onClick={() => hideModal()}
							type='button'
							className='text-base1 cursor-pointer rounded-md py-2 font-semibold transition duration-200 hover:bg-zinc-700/20 hover:brightness-110'
						>
							Cancel
						</button>
						<button
							onClick={() => handleSaveNewYear()}
							type='button'
							className='bg-highlight cursor-pointer rounded-md py-2 font-semibold text-black transition duration-200 hover:brightness-110'
						>
							Add
						</button>
					</div>

					{/* {errors.noChange && ( */}
					{/* 	<div className='text-xs font-medium text-red-600'> */}
					{/* 		{errors.noChange || '-'} */}
					{/* 	</div> */}
					{/* )} */}
				</div>
			</div>
		</div>
	);
};
