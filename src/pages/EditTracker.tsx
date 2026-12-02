import { Icon } from '@iconify/react';
import { useRef, useState } from 'react';
import { themes } from '../constants/themes';

export const EditTracker = ({
	showEditModal,
	setShowEditModal,
	selectedTracker,
	setSelectedTracker,
	setTrackers,
}) => {
	const trackers = JSON.parse(localStorage.getItem('trackers'));
	const [showColorDropdown, setShowColorDropdown] = useState(false);
	const [changed, setChanged] = useState();
	const [errors, setErrors] = useState({
		name: '',
		metric: '',
		noChange: '',
	});
	const originalTracker = useRef(selectedTracker);
	console.log('original tracker', originalTracker);

	function handleUpdate() {
		if (
			originalTracker.current.name === selectedTracker.name &&
			originalTracker.current.colorTheme === selectedTracker.colorTheme &&
			originalTracker.current.type === 1 &&
			originalTracker.current.amount === selectedTracker.amount
		) {
			setErrors((prev) => ({
				...prev,
				noChange: 'No change was made. Skipping update.',
			}));
			return;
		}
		console.log('Some change happened of the validation failed');
		return;
		const updatedTrackers = trackers.map((t) =>
			t.id === selectedTracker.id ? selectedTracker : t,
		);
		setTrackers(updatedTrackers);
		sessionStorage.setItem('trackers', updatedTrackers.stringify());
		setShowEditModal(false);
	}

	return (
		<div
			className={`${!showEditModal ? 'invisible h-0 w-0 opacity-0 ' : 'visible fixed top-0 right-0 bottom-0 left-0 z-10 flex h-dvh w-dvw items-center justify-center bg-black/60 opacity-100'}`}
		>
			<div
				className={`${showEditModal ? 'visible min-w-90 translate-y-5 opacity-100' : '-trasnlate-y-5 h-0 opacity-0'} rouded-md invisible absolute z-20 flex justify-center gap-3 rounded-sm border border-white/20 bg-bg2 px-5 pt-10 pb-6 transition duration-400`}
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
										className='rounded-md bg-bg2 px-4 py-2 text-base1 outline-0'
									/>
									{/* Warning block */}
									<div
										className={`${
											errors.name
												? 'translate-y-0 opacity-100'
												: '-translate-y-2 pointer-events-none bg-transparent opacity-0'
										} absolute top-[123%] left-[30%] flex items-center gap-2 rounded-sm bg-white p-3 font-semibold text-sm transition duration-200`}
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
											className='rounded-md bg-bg2 px-4 py-2 text-base1 outline-0'
										/>
										{/* Warning block */}
										<div
											className={`${
												errors.metric
													? 'translate-y-0 opacity-100'
													: '-translate-y-2 pointer-events-none bg-transparent opacity-0'
											} absolute top-[123%] left-[30%] flex items-center gap-2 rounded-sm bg-white p-3 font-semibold text-sm transition duration-200`}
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
											className='flex cursor-pointer items-center justify-between gap-2 rounded-md bg-bg2 px-5 py-2'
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
													: '-translate-y-2 pointer-events-none bg-transparent opacity-0'
											} absolute top-[105%] left-0 grid w-[130%] grid-cols-2 rounded-sm border border-white/5 bg-bg2 py-1.5 transition duration-200`}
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
													className='flex cursor-pointer items-center gap-2 rounded-t-md bg-bg2 px-6 py-2 text-base1 transition duration-150 hover:bg-bg'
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

								<div className='flex flex-col gap-2'>
									<div className='grid grid-cols-2 justify-center gap-5'>
										<button
											onClick={() => setShowEditModal(false)}
											type='button'
											className='cursor-pointer rounded-md py-2 font-semibold text-base1 transition duration-200 hover:bg-zinc-700/20 hover:brightness-110'
										>
											Cancel
										</button>
										<button
											onClick={handleUpdate}
											type='button'
											className='cursor-pointer rounded-md bg-highlight py-2 font-semibold text-black transition duration-200 hover:brightness-110'
										>
											Update tracker
										</button>
									</div>

									{errors.noChange && (
										<div className='font-medium text-red-600 text-xs'>
											{errors.noChange || '-'}
										</div>
									)}
								</div>
							</div>
						)}
					</div>
				</div>
			</div>
		</div>
	);
};
