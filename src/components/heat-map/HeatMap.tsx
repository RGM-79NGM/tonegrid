import { Icon } from '@iconify/react';
import dayjs from 'dayjs';
import { Fragment, useEffect, useRef, useState } from 'react';
import { calculateTotalAmount } from '../../calculations/calculateTotalAmount.ts';
import { calculateTotalDays } from '../../calculations/calculateTotalDays.ts';
import {
	returnColorIntensity,
	returnColorTheme,
} from '../../constants/themes.ts';
import { EditTracker } from '../../pages/EditTracker.tsx';
import { AddEntryModal } from '../modals/AddEntryModal.tsx';
import { ConfirmationModal } from '../modals/ConfirmationModal.tsx';
import { MenuOptions } from './MenuOptions.tsx';
import { Select } from './Select.tsx';
import { Square } from './Square.tsx';
const COLOR_INTENSITY_LEVELS = [0, 1, 2, 3, 4];
const TOTAL_WEEKS = 53;
const DAYS_PER_WEEK = 7;
// Tooltips are ~300px wide; on the outer columns, anchor them to the square's
// edge instead of centering so they don't overflow the page horizontally.
const TOOLTIP_EDGE_COLUMNS = 12;

const getTooltipAlign = (dayIndex: number) => {
	const column = Math.floor(dayIndex / DAYS_PER_WEEK);
	if (column < TOOLTIP_EDGE_COLUMNS) return 'left';
	if (column >= TOTAL_WEEKS - TOOLTIP_EDGE_COLUMNS) return 'right';
	return 'center';
};

export const HeatMap = ({
	tracker,
	trackers,
	setTrackers,
	handleDeleteTracker,
}: any) => {
	console.log('this is the tracker: ', tracker);
	const [expandedTracker, setExpandedTracker] = useState(null);
	const [selectedTracker, setSelectedTracker] = useState(tracker);
	const [selectedDay, setSelectedDay] = useState(null);
	const [showModal, setShowModal] = useState(false);
	const [showEditModal, setShowEditModal] = useState(false);
	const [showMenuDropdown, setShowMenuDropdown] = useState(false);
	const [trackerId, setTrackerId] = useState(null);
	const [showDropdown, setShowDropdown] = useState(false);
	const theme = returnColorTheme(tracker.colorTheme);
	const totalAmount = calculateTotalAmount(tracker);
	const totalDays = calculateTotalDays(tracker);

	const menuRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		if (!showMenuDropdown) return;

		const handleClickOutside = (e: MouseEvent) => {
			if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
				setShowMenuDropdown(false);
			}
		};

		document.addEventListener('mousedown', handleClickOutside);
		return () => document.removeEventListener('mousedown', handleClickOutside);
	}, [showMenuDropdown]);

	return (
		<>
			<div
				onBlur={() => setShowDropdown(false)}
				className='flex flex-1 justify-center'
			>
				<div className='90vw,1200px)] flex w-[clamp(200px, flex-col items-center justify-center gap-2 rounded-md bg-bg2 p-3'>
					<header className='flex w-full items-center justify-between pr-1 font-medium text-[18px] text-gray-200'>
						<div className='flex items-center gap-5'>
							<Select
								showDropDown={showDropdown}
								setShowDropDown={setShowDropdown}
							/>
							<div className='flex items-center gap-2'>
								<span className='text-base1 text-sm lg:text-base xl:text-md'>
									{tracker?.name || '-'}
								</span>
								<span className='text-base2 text-xs lg:text-sm'>
									{tracker?.type === 1
										? `${totalAmount} ${tracker.metric}`
										: `${totalDays === 1 ? `${String(totalDays || 0).padStart(2, '0')} day` : `${String(totalDays).padStart(2, '0')} days`} `}
								</span>
							</div>
						</div>
						<div className='flex h-full items-center gap-2 p-0.5'>
							<div className='flex items-center gap-2 text-[13px] text-base2 sm:text-[13px] xl:text-[16px]'>
								less
								<div className='grid grid-flow-col grid-cols-[repeat(5,var(--cell-size))] grid-rows-[repeat(1,var(--cell-size))] justify-center gap-px p-1 [--cell-size:12px] max-[600px]:gap-px sm:gap-px md:gap-0.5 lg:gap-0.75 min-[450px]:gap-0.5 sm:[--cell-size:9px] md:[--cell-size:11px] lg:[--cell-size:15px] xl:[--cell-size:16px] min-[450px]:[--cell-size:6px]'>
									{COLOR_INTENSITY_LEVELS.map((item) => (
										<div
											key={item}
											style={{
												backgroundColor: returnColorIntensity(theme, item),
											}}
											className='flex cursor-pointer items-center justify-center rounded-sm text-white text-xs xl:rounded-[3.2px] min-[450px]:rounded-[1.7px]'
										/>
									))}
								</div>
								more
							</div>
							<div className='cursor-pointer rounded-full p-px hover:bg-white/10'>
								<Icon
									onClick={() =>
										setExpandedTracker((prev) =>
											prev === tracker.id ? null : tracker.id,
										)
									}
									icon='mdi:keyboard-arrow-down'
									className='size-lg text-base1 max-[550px]:size-3 max-[580px]:size-4'
								/>
							</div>
						</div>
					</header>

					<main className='grid grid-cols-[auto_1fr] gap-1'>
						<div className='pointer-events-none hidden items-center text-[15px] text-base2 leading-1 xl:grid xl:grid-rows-[repeat(7,var(--cell-size))]'>
							<div className='opacity-0'>sun</div>
							<div>mon</div>
							<div className='opacity-0'>tue</div>
							<div>wed</div>
							<div className='opacity-0'>thu</div>
							<div>fri</div>
							<div className='opacity-0'>sat</div>
						</div>

						{/* Days */}
						<div className='grid grid-flow-col grid-cols-[repeat(53,var(--cell-size))] grid-rows-[repeat(7,var(--cell-size))] justify-center p-1 [--cell-size:12px] sm:gap-0.5 md:gap-0.5 lg:gap-0.75 xl:gap-1 min-[450px]:gap-0.5 sm:[--cell-size:9px] md:[--cell-size:11px] lg:[--cell-size:15px] xl:[--cell-size:15px] min-[450px]:[--cell-size:6px]'>
							{tracker?.days?.map((day: any, i: any) => {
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
					</main>

					<div
						className={`grid w-full flex-col gap-0.75 transition-all duration-400 ease-in-out ${
							expandedTracker === tracker.id
								? 'visible translate-y-1.5 grid-rows-[1fr] opacity-100'
								: '-translate-y-1.5 invisible grid-rows-[0fr] opacity-0'
						} `}
					>
						<div
							className={`flex items-center justify-between pr-10 ${
								showMenuDropdown ? 'overflow-visible' : 'overflow-hidden'
							}`}
						>
							{tracker.type === 0 ? (
								<div className='flex w-full flex-col p-2 text-[13px] leading-tight max-[580px]:text-[9px] max-[650px]:text-[11px]'>
									<span>Current Streak: 3</span>
									<span>Longest streak: 20</span>
									{/* <span>Average: 2</span> */}
									<span>Total entries: 10 days</span>
								</div>
							) : (
								<div className='flex w-full flex-col p-2 text-[13px] leading-tight max-[580px]:text-[9px] max-[650px]:text-[11px] max-[700px]:text-xs'>
									<span>Today: $10.00</span>
									<span>Average: $21.00</span>
									<span>Current streak: 5</span>
									<span>Total: $3,231,000.000</span>
								</div>
							)}

							<div className='flex items-center gap-2'>
								<div ref={menuRef} className='relative'>
									<button
										type='button'
										title='More options'
										onClick={() => {
											setShowMenuDropdown((prev) => !prev);
										}}
										className='relative cursor-pointer rounded-full p-1.75 transition duration-200 hover:bg-white/10'
									>
										<Icon
											icon='akar-icons:more-vertical'
											className='size-4 min-[700px]:size-4.5'
										/>
									</button>

									<MenuOptions
										showMenuDropdown={showMenuDropdown}
										setShowMenuDropdown={setShowMenuDropdown}
										setSelectedTracker={setSelectedTracker}
										setShowEditModal={setShowEditModal}
										setTrackerId={setTrackerId}
										tracker={tracker}
									/>
								</div>

								<button
									onClick={() => {
										setSelectedDay(() => {
											setSelectedTracker(tracker);
											const today = dayjs().format('YYYY-MM-DD');
											const trackerDate = tracker.days.find(
												(d) => d.dayLabel === today,
											);

											console.log('Tracker date: ', trackerDate);

											setSelectedDay(trackerDate);
											return trackerDate;
										});
										setShowModal(true);
									}}
									type='button'
									className='flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-md bg-white/20 px-4 py-2 text-xs transition duration-300 *:items-center hover:bg-white/30 min-[750px]:text-base'
								>
									Log today
									<Icon icon='heroicons:pencil-solid' className='' />
								</button>
							</div>
						</div>
					</div>
				</div>
			</div>

			{/* Modals */}

			{/* Day Details */}
			<AddEntryModal
				showModal={showModal}
				hideModal={() => {
					setShowModal(false);
					setSelectedDay(null);
					setSelectedTracker(null);
				}}
				selectedTracker={selectedTracker}
				setSelectedTracker={setSelectedTracker}
				selectedDay={selectedDay}
				setSelectedDay={setSelectedDay}
				trackers={trackers}
				setTrackers={setTrackers}
			/>

			{/* Confirmation when deleting a tracker */}
			<ConfirmationModal
				trackerId={trackerId}
				setTrackerId={setTrackerId}
				handleDeleteTracker={handleDeleteTracker}
			/>

			{/* Edit tracker */}
			<EditTracker
				selectedTracker={selectedTracker}
				setSelectedTracker={setSelectedTracker}
				showEditModal={showEditModal}
				setShowEditModal={setShowEditModal}
				setTrackers={setTrackers}
			/>
		</>
	);
};
