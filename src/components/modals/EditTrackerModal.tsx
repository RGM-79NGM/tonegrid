import { Icon } from '@iconify/react';
import dayjs from 'dayjs';
import { useRef, useState } from 'react';
import { calculateBlockColor } from '../../calculations/calculateBlockColor';
import { themes } from '../../constants/themes';
import { ConfirmYearExclusion } from './ConfirmYearExclusionModal';

export const EditTrackerModal = ({
	showEditModal,
	setShowEditModal,
	selectedTracker,
	setSelectedTracker,
	setTrackers,
}) => {
	const trackers = JSON.parse(localStorage.getItem('trackers'));
	const [showColorDropdown, setShowColorDropdown] = useState(false);
	const [errors, setErrors] = useState({
		name: '',
		metric: '',
		noChange: '',
	});

	const [confirmedExclusion, setConfirmedExclusion] = useState(false);
	const [showExcludeConfirmationModal, setShowExcludeConfirmationModal] =
		useState(false);
	const [selectedYearToExclude, setSelectedYearToExclude] = useState(null);

	const originalTracker = useRef(selectedTracker);
	const currentYear = String(dayjs().year());

	function handleUpdate() {
		let finalTracker = selectedTracker;

		const isUnchanged =
			originalTracker.current.name === selectedTracker.name &&
			originalTracker.current.colorTheme === selectedTracker.colorTheme &&
			(originalTracker.current.type !== 1 ||
				originalTracker.current.amount === selectedTracker.amount);

		if (isUnchanged) {
			setErrors((prev) => ({
				...prev,
				noChange: 'No change was made. Skipping update.',
			}));
			return;
		}

		if (originalTracker.current.colorTheme !== selectedTracker.colorTheme) {
			finalTracker = {
				...finalTracker,
				days: finalTracker.days.map((d) => ({
					...d,
					blockColor: calculateBlockColor(d, finalTracker),
				})),
			};
		}

		const updatedTrackers = trackers.map((t) =>
			t.id === selectedTracker.id ? finalTracker : t,
		);
		setTrackers(updatedTrackers);
		localStorage.setItem('trackers', JSON.stringify(updatedTrackers));
		setShowEditModal(false);
	}

	function handleExcludeYear(year) {
		if (!confirmedExclusion) {
			setSelectedYearToExclude(year);
			setShowExcludeConfirmationModal(true);
		} else {
			const updatedTracker = {
				...selectedTracker,
				years: selectedTracker?.years?.filter(
					(y) => y.label !== selectedYearToExclude?.label,
				),
			};

			setSelectedTracker((prev) => ({
				...prev,
				years: prev.years?.filter(
					(y) => y.label !== selectedYearToExclude.label,
				),
			}));
			const updatedTrackers = trackers.map((t) =>
				t.id === selectedTracker.id ? updatedTracker : t,
			);
			localStorage.setItem('trackers', JSON.stringify(updatedTrackers));
			setShowExcludeConfirmationModal(false);
		}
	}

	return (
		<div
			className={`fixed inset-0 z-10 flex items-center justify-center ${!showEditModal ? 'pointer-events-none invisible opacity-0' : 'visible bg-black/60 pb-20 opacity-100'}`}
		>
			<div
				className={`${showEditModal ? 'visible min-w-90 translate-y-5 opacity-100' : 'pointer-events-none invisible h-0 -translate-y-5 overflow-hidden opacity-0'} bg-bg2 absolute z-20 flex justify-center gap-3 rounded-sm border border-white/20 px-5 pt-10 pb-6 transition duration-400`}
			>
				<div className='w-full'>
					<div
						onBlur={() => {
							setShowColorDropdown(false);
						}}
						className='flex w-full flex-col items-center'
					>
						<h1 className='font-nunito text-3xl'>Update your tracker</h1>

						{/* Fields */}
						{showEditModal && (
							<div className='*:bg- grid w-full grid-rows-[repeat(3,1fr)_auto] gap-8 p-[5%]'>
								<div className='relative flex flex-col gap-1'>
									Tracker Title
									<input
										value={selectedTracker?.name}
										onChange={(e) =>
											setSelectedTracker((prev) => ({
												...prev,
												name: e.target.value,
											}))
										}
										type='text'
										onFocus={() => setErrors((prev) => ({ ...prev, name: '' }))}
										className='bg-bg2 text-base1 rounded-md px-4 py-2 outline-0'
									/>
									{/* Warning block */}
									<div
										className={`${
											errors.name
												? 'translate-y-0 opacity-100'
												: 'pointer-events-none -translate-y-2 bg-transparent opacity-0'
										} absolute top-[123%] left-[30%] flex items-center gap-2 rounded-sm bg-white p-3 text-sm font-semibold transition duration-200`}
									>
										<div className='absolute top-[-19%] size-4.5 rotate-45 bg-white' />
										<div className='flex items-center justify-center rounded-sm bg-orange-600 p-1'>
											<Icon
												icon='material-symbols:error'
												className='text-white'
											/>
										</div>
										<div className='text-zinc-800'>{errors?.name || '-'}</div>
									</div>
								</div>

								{selectedTracker.type === 1 && (
									<div className='relative flex flex-col gap-1'>
										Tracker Metric(e.g. hours, miles, $)
										<input
											value={selectedTracker?.metric}
											onChange={(e) =>
												setSelectedTracker((prev) => ({
													...prev,
													metric: e.target.value,
												}))
											}
											type='text'
											onFocus={() =>
												setErrors((prev) => ({ ...prev, metric: '' }))
											}
											className='bg-bg2 text-base1 rounded-md px-4 py-2 outline-0'
										/>
										{/* Warning block */}
										<div
											className={`${
												errors.metric
													? 'translate-y-0 opacity-100'
													: 'pointer-events-none -translate-y-2 bg-transparent opacity-0'
											} absolute top-[123%] left-[30%] flex items-center gap-2 rounded-sm bg-white p-3 text-sm font-semibold transition duration-200`}
										>
											<div className='absolute top-[-19%] size-4.5 rotate-45 bg-white' />
											<div className='flex items-center justify-center rounded-sm bg-orange-600 p-1'>
												<Icon
													icon='material-symbols:error'
													className='text-white'
												/>
											</div>
											<div className='text-zinc-800'>
												{errors?.metric || '-'}
											</div>
										</div>
									</div>
								)}

								{/* Select the color theme */}
								<div className='flex flex-col gap-1'>
									Color theme
									<div className='relative flex flex-col gap-2'>
										<button
											onClick={() => setShowColorDropdown((prev) => !prev)}
											type='button'
											className='bg-bg2 flex cursor-pointer items-center justify-between gap-2 rounded-md px-5 py-2'
										>
											<div className='flex items-center gap-2'>
												<div
													style={{
														backgroundColor:
															themes[selectedTracker.colorTheme].highlight,
													}}
													className='size-3 rounded-sm'
												/>
												{themes[selectedTracker.colorTheme]?.label}
											</div>

											<Icon icon='mdi:keyboard-arrow-down' />
										</button>

										{/* Dropdown */}
										<ul
											onMouseDown={(e) => e.preventDefault()}
											className={`${
												showColorDropdown
													? 'translate-y-0 opacity-100'
													: 'pointer-events-none -translate-y-2 bg-transparent opacity-0'
											} bg-bg2 absolute top-[105%] left-0 grid w-[130%] grid-cols-2 rounded-sm border border-white/5 py-1.5 transition duration-200`}
										>
											{Object.entries(themes).map(([name, theme]) => (
												<li
													key={name}
													onKeyDown={() => {
														if (selectedTracker.colorTheme !== name) {
															setSelectedTracker((prev) => ({
																...prev,
																colorTheme: name,
															}));
														}
														setShowColorDropdown((prev) => !prev);
													}}
													onClick={() => {
														if (selectedTracker.colorTheme !== name) {
															setSelectedTracker((prev) => ({
																...prev,
																colorTheme: name,
															}));
														}
														setShowColorDropdown((prev) => !prev);
													}}
													className='bg-bg2 text-base1 hover:bg-bg flex cursor-pointer items-center gap-2 rounded-t-md px-6 py-2 transition duration-150'
												>
													<div
														style={{
															backgroundColor: theme.highlight,
														}}
														className='size-3 rounded-sm'
													/>
													{theme?.label || '-'}
												</li>
											))}
										</ul>
									</div>
								</div>

								{/* Years */}
								<div className='flex flex-col gap-2'>
									<h2 className='flex items-center justify-between font-semibold'>
										Tracker Years
										<button
											title='Add a new year to this tracker'
											className='cursor-pointer rounded-full p-px transition duration-200 hover:bg-white/20'
										>
											<Icon icon='akar-icons:plus' />{' '}
										</button>
									</h2>
									<div className='grid grid-cols-3 gap-2'>
										{selectedTracker?.years
											?.filter((y) => y?.label !== '12M')
											.map((year) => (
												<div
													key={year?.label}
													className='bg-bg2 text-base1 flex size-22 flex-col items-center justify-center gap-px rounded-full border border-white/20 p-2'
												>
													<span>{year?.label || '-'}</span>

													{year?.label !== '12M' &&
														year?.label !== currentYear && (
															<div
																title='Exclude title year'
																onClick={() => handleExcludeYear(year)}
																className='cursor-pointer rounded-full p-2 transition duration-200 hover:bg-white/15'
															>
																<Icon icon='akar-icons:trash-can' />
															</div>
														)}
												</div>
											))}
										<div></div>
									</div>
								</div>

								<div className='flex flex-col gap-2'>
									<div className='grid grid-cols-2 justify-center gap-5'>
										<button
											onClick={() => setShowEditModal(false)}
											type='button'
											className='text-base1 cursor-pointer rounded-md py-2 font-semibold transition duration-200 hover:bg-zinc-700/20 hover:brightness-110'
										>
											Cancel
										</button>
										<button
											onClick={handleUpdate}
											type='button'
											className='bg-highlight cursor-pointer rounded-md py-2 font-semibold text-black transition duration-200 hover:brightness-110'
										>
											Update tracker
										</button>
									</div>

									{errors.noChange && (
										<div className='text-xs font-medium text-red-600'>
											{errors.noChange || '-'}
										</div>
									)}
								</div>
							</div>
						)}
					</div>
				</div>
			</div>

			<ConfirmYearExclusion
				showModal={showExcludeConfirmationModal}
				hideModal={() => setShowExcludeConfirmationModal(false)}
				selectedYearToExclude={selectedYearToExclude}
				handleExcludeYear={handleExcludeYear}
			/>
		</div>
	);
};
