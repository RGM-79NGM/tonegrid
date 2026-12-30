import dayjs from 'dayjs';
import { useEffect, useState } from 'react';
import {
	handleRemoveAmountDay,
	handleRemoveBinaryDay,
	handleSaveAmountDay,
	handleSaveBinaryDay,
} from '../../calculations/saveNewEntry.ts';
import { themes } from '../../constants/themes.ts';

export const AddEntryModal = ({
	showModal,
	hideModal,
	selectedTracker,
	trackers,
	setTrackers,
	selectedDay,
	setSelectedDay,
	selectedYear,
}: any) => {
	const [trueOriginalDay, setTrueOriginalDay] = useState(selectedDay);
	const colorTheme = selectedTracker
		? themes[selectedTracker.colorTheme]
		: themes.terminal;

	// function calculateBlockColor(someDay: any, completeTracker: any) {
	// 	if (completeTracker.type === 1) {
	// 		let squareColor: any;
	//
	// 		if (someDay.dayNumber === null) {
	// 			squareColor = 'transparent';
	// 		} else if (Number(someDay.amount) <= 0) {
	// 			squareColor = 'var(--color-bg)';
	// 		} else if (!completeTracker.level4) {
	// 			squareColor = colorTheme.block4;
	// 		} else if (
	// 			someDay.amount <= completeTracker.level4 &&
	// 			someDay.amount > completeTracker.level3
	// 		) {
	// 			squareColor = colorTheme.block4;
	// 		} else if (
	// 			someDay.amount <= completeTracker.level3 &&
	// 			someDay.amount > completeTracker.level2
	// 		) {
	// 			squareColor = colorTheme.block3;
	// 		} else if (
	// 			someDay.amount <= completeTracker.level2 &&
	// 			someDay.amount > completeTracker.level1
	// 		) {
	// 			squareColor = colorTheme.block2;
	// 		} else if (
	// 			someDay.amount <= completeTracker.level1 &&
	// 			someDay.amount > 0
	// 		) {
	// 			squareColor = colorTheme.block1;
	// 		} else {
	// 			squareColor = 'var(--color-bg)';
	// 		}
	// 		return squareColor;
	// 	}
	// }

	useEffect(() => {
		if (!showModal) return;

		const handleKeyDown = (e: KeyboardEvent) => {
			if (e.key === 'Escape') {
				if (e.key === 'Escape') {
					hideModal();
				}
			}
		};

		window.addEventListener('keydown', handleKeyDown);
		return () => window.removeEventListener('keydown', handleKeyDown);
	}, [showModal, hideModal]);

	useEffect(() => {
		if (showModal) setTrueOriginalDay(selectedDay);
	}, [showModal, selectedDay?.dayLabel]);

	return (
		<div
			className={`fixed inset-0 z-10 flex items-center justify-center ${!showModal ? 'pointer-events-none invisible opacity-0' : 'visible bg-black/60 opacity-100'}`}
		>
			<div
				className={`${showModal ? 'visible min-w-130 translate-y-5 opacity-100' : 'pointer-events-none invisible h-0 -translate-y-5 overflow-hidden opacity-0'} bg-bg2 absolute z-20 flex flex-col gap-3 rounded-sm border border-white/20 p-4 transition duration-400`}
			>
				{showModal && selectedDay && (
					<>
						<div className='grid grid-cols-[auto_1fr_auto] items-center gap-2'>
							<div
								style={{ backgroundColor: colorTheme?.highlight }}
								className='size-3 rounded-xs'
							/>
							<span className='text-lg font-semibold wrap-anywhere'>
								{selectedTracker?.name || '-'}
							</span>
							<button
								type='button'
								onClick={() => hideModal()}
								className='cursor-pointer rounded-md bg-white/10 px-0.75 py-px text-sm font-semibold transition duration-150 hover:-translate-y-0.5'
							>
								Esc
							</button>
						</div>

						<div className='flex flex-col gap-2 px-2 pt-3'>
							<div className='flex items-center gap-5'>
								<div className='mr-2 font-normal'>Date:</div>
								<div className=''>
									{dayjs(selectedDay?.dayLabel).format('MMMM DD, YYYY - ddd')}
								</div>
							</div>

							{selectedTracker?.type === 1 && (
								<div className='flex items-center gap-5'>
									<div className='mr-0 font-normal'>
										{selectedTracker?.metric}:
									</div>

									<div className='rounded-md p-3'>
										<input
											type='number'
											min='0'
											onKeyDown={(e) => {
												if (['-', '+', 'e', 'E'].includes(e.key))
													e.preventDefault();
											}}
											value={selectedDay.amount}
											onChange={(e) => {
												const value = e.target.value;
												if (value !== '' && Number(value) < 0) return;
												setSelectedDay((prev) => ({ ...prev, amount: value }));
											}}
											placeholder={`Today's amount of ${selectedTracker?.metric || '-'}`}
											className='w-full resize-none outline-0 [-moz-appearance:textfield] [&::-webkit-inner-spin-button]:m-0 [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:m-0 [&::-webkit-outer-spin-button]:appearance-none'
										/>
									</div>
								</div>
							)}

							<div className=''>
								<h3>Notes:</h3>
								<div className='mt-2 p-3'>
									<textarea
										value={selectedDay?.notes}
										onChange={(e) =>
											setSelectedDay((prev) => ({
												...prev,
												notes: e.target.value,
											}))
										}
										rows={5}
										placeholder={`Today's notes...`}
										className='w-full resize-none outline-0'
									/>
								</div>
							</div>

							{/* Buttons */}
							<div className='flex w-full justify-end px-4'>
								<div className='flex gap-5'>
									{(selectedDay?.checked || selectedDay?.amount > 0) && (
										<button
											onClick={() => {
												if (selectedTracker.type === 0) {
													handleRemoveBinaryDay({
														selectedTracker,
														selectedYear,
														selectedDay,
														trackers,
														setTrackers,
														hideModal,
													});
												} else {
													handleRemoveAmountDay({
														selectedTracker,
														selectedDay,
														selectedYear,
														setTrackers,
														hideModal,
														trackers,
													});
												}
											}}
											type='button'
											className='cursor-pointer rounded-[5px] bg-red-500 px-5 py-2 font-semibold transition duration-150 hover:brightness-90'
										>
											Remove entry
										</button>
									)}
									<button
										onClick={() => {
											if (selectedTracker.type === 0) {
												handleSaveBinaryDay({
													selectedTracker,
													selectedYear,
													selectedDay,
													trackers,
													setTrackers,
													hideModal,
												});
											} else {
												handleSaveAmountDay({
													selectedDay,
													selectedTracker,
													trueOriginalDay,
													trackers,
													setTrackers,
													hideModal,
												});
											}
										}}
										type='button'
										className='cursor-pointer rounded-[5px] bg-emerald-600 px-5 py-2 font-semibold transition duration-150 hover:brightness-105'
									>
										{selectedTracker.type === 0
											? selectedDay.checked
												? 'Save'
												: 'Complete'
											: 'Save'}
									</button>
								</div>
							</div>
						</div>
					</>
				)}
			</div>
		</div>
	);
};
