import { Icon } from '@iconify/react';
import dayjs from 'dayjs';
import { useEffect, useRef, useState } from 'react';
import { calculateTotalAmount } from '../../calculations/calculateTotalAmount.ts';
import { calculateTotalDays } from '../../calculations/calculateTotalDays.ts';
// import { generate3MonthDays } from '../../calculations/generate90Days.ts';
// import { generate12MonthDays } from '../../calculations/generate365Days.ts';
import { generate12MonthDays2 } from '../../calculations/generate365Days2.ts';
import {
	returnColorIntensity,
	returnColorTheme,
} from '../../constants/themes.ts';
import { AddEntryModal } from '../modals/AddEntryModal.tsx';
import { ConfirmationModal } from '../modals/ConfirmationModal.tsx';
import { EditTrackerModal } from '../modals/EditTrackerModal.tsx';
import { AmountTrackerAnalytics } from './analytics/AmountTrackerAnalytics.tsx';
import { CheckboxTrackerAnalytics } from './analytics/CheckboxTrackerAnalytics.tsx';
import { CurrentYearGrid } from './grids/CurrentYearGrid.tsx';
import { SixMonthsGrid } from './grids/SixMonthsGrid.tsx';
import { ThreeMonthsGrid } from './grids/ThreeMonthsGrid.tsx';
import { TwelveMonthsGrid } from './grids/TwelveMonthsGrid.tsx';
import { MenuOptions } from './MenuOptions.tsx';
import { Select } from './Select.tsx';

// import { Square } from './Square.tsx';
const COLOR_INTENSITY_LEVELS = [0, 1, 2, 3, 4];

export const HeatMap = ({
	tracker,
	trackers,
	setTrackers,
	handleDeleteTracker,
}: any) => {
	// console.log('tracker: ', tracker);

	const currentYear = String(dayjs().year());
	const [expandedTracker, setExpandedTracker] = useState(null);
	const [selectedTracker, setSelectedTracker] = useState(tracker);
	const [selectedDay, setSelectedDay] = useState(null);
	const [showModal, setShowModal] = useState(false);
	const [showEditModal, setShowEditModal] = useState(false);
	const [showMenuDropdown, setShowMenuDropdown] = useState(false);
	const [trackerId, setTrackerId] = useState(null);
	const [showDropdown, setShowDropdown] = useState(false);
	const theme = returnColorTheme(tracker.colorTheme);
	const [selectedYear, setSelectedYear] = useState(
		tracker.years.find((ty) => String(ty.label) === String(currentYear)),
	);
	const totalAmount = calculateTotalAmount(tracker, selectedYear);
	const [gridLayout, setGridLayout] = useState('currentYear');
	const menuRef = useRef<HTMLDivElement>(null);

	const totalDays = calculateTotalDays(selectedYear);
	// const twelveMonthDays = generate12MonthDays2(tracker, selectedYear);

	const yearToLog = tracker?.years?.find((y) => y.label === '2023');

	console.log('📌 yearToLog 2023: ', yearToLog);

	// console.log('those are the 12 month days generated: ', twelveMonthDays);

	// if (trackers[0].id === tracker.id) {
	// 	console.log('12 month days: ', twelveMonthDays);
	// }

	function returnGridLayout() {
		switch (gridLayout) {
			case 'currentYear':
				return (
					<CurrentYearGrid
						tracker={tracker}
						selectedYear={selectedYear}
						setSelectedTracker={setSelectedTracker}
						setSelectedDay={setSelectedDay}
						setShowModal={setShowModal}
					/>
				);
			// case '3M':
			// 	return (
			// 		<ThreeMonthsGrid
			// 			tracker={{ ...tracker, days: threeMonthDays }}
			// 			setSelectedTracker={setSelectedTracker}
			// 			setSelectedDay={setSelectedDay}
			// 			setShowModal={setShowModal}
			// 		/>
			// 	);
			// case '6M':
			// 	return (
			// 		<SixMonthsGrid
			// 			tracker={{ ...tracker, days: threeMonthDays }}
			// 			setSelectedTracker={setSelectedTracker}
			// 			setSelectedDay={setSelectedDay}
			// 			setShowModal={setShowModal}
			// 		/>
			// 	);
			case '12M':
				return (
					<TwelveMonthsGrid
						tracker={tracker}
						selectedYear={selectedYear}
						setSelectedTracker={setSelectedTracker}
						setSelectedDay={setSelectedDay}
						setShowModal={setShowModal}
					/>
				);
			// case '12M':
			// 	return (
			// 		<CurrentYearGrid
			// 			tracker={{
			// 				...tracker,
			// 				years: tracker.years.map((ty) => {
			// 					let yearToReturn = {};
			// 					if (String(ty.label) === String(currentYear)) {
			// 						yearToReturn = { ...ty, days: twelveMonthDays };
			// 					} else {
			// 						yearToReturn = { ...ty };
			// 					}
			// 					return yearToReturn;
			// 				}),
			// 			}}
			// 			selectedYear={selectedYear}
			// 			setSelectedTracker={setSelectedTracker}
			// 			setSelectedDay={setSelectedDay}
			// 			setShowModal={setShowModal}
			// 		/>
			// 	);
			default:
				return (
					<CurrentYearGrid
						selectedYear={selectedYear}
						tracker={tracker}
						setSelectedTracker={setSelectedTracker}
						setSelectedDay={setSelectedDay}
						setShowModal={setShowModal}
					/>
				);
		}
	}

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
				<div className='bg-bg2 flex flex-col items-center justify-center gap-2 rounded-md p-3'>
					<header className='flex w-full items-center justify-between pr-1 text-[18px] font-medium text-gray-200'>
						<div className='flex items-center gap-5'>
							<Select
								gridLayout={gridLayout}
								setGridLayout={setGridLayout}
								showDropDown={showDropdown}
								setShowDropDown={setShowDropdown}
								tracker={tracker}
								selectedYear={selectedYear}
								setSelectedYear={setSelectedYear}
							/>
							<div className='flex items-center gap-2'>
								<span className='text-base1 xl:text-md text-sm lg:text-base'>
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
							<div className='text-base2 flex items-center gap-2 text-[13px] sm:text-[13px] xl:text-[16px]'>
								less
								<div className='grid grid-flow-col grid-cols-[repeat(5,var(--cell-size))] grid-rows-[repeat(1,var(--cell-size))] justify-center gap-px p-1 [--cell-size:12px] max-[600px]:gap-px min-[450px]:gap-0.5 min-[450px]:[--cell-size:6px] sm:gap-px sm:[--cell-size:9px] md:gap-0.5 md:[--cell-size:11px] lg:gap-0.75 lg:[--cell-size:15px] xl:[--cell-size:16px]'>
									{COLOR_INTENSITY_LEVELS.map((item) => (
										<div
											key={item}
											style={{
												backgroundColor: returnColorIntensity(theme, item),
											}}
											className='flex cursor-pointer items-center justify-center rounded-sm text-xs text-white min-[450px]:rounded-[1.7px] xl:rounded-[3.2px]'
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
									className='size-lg text-base1 max-[580px]:size-4 max-[550px]:size-3'
								/>
							</div>
						</div>
					</header>

					<main className='grid grid-cols-[auto_1fr] gap-1'>
						<div className='text-base2 pointer-events-none hidden items-center text-[15px] leading-1 xl:grid xl:grid-rows-[repeat(7,var(--cell-size))]'>
							<div className='opacity-0'>sun</div>
							<div>mon</div>
							<div className='opacity-0'>tue</div>
							<div>wed</div>
							<div className='opacity-0'>thu</div>
							<div>fri</div>
							<div className='opacity-0'>sat</div>
						</div>

						{/* Days grid */}
						{returnGridLayout()}
					</main>

					<div
						className={`grid w-full flex-col gap-0.75 transition-all duration-400 ease-in-out ${
							expandedTracker === tracker.id
								? 'visible translate-y-1.5 grid-rows-[1fr] opacity-100'
								: 'invisible -translate-y-1.5 grid-rows-[0fr] opacity-0'
						} `}
					>
						<div
							className={`flex items-center justify-between pr-10 ${
								showMenuDropdown ? 'overflow-visible' : 'overflow-hidden'
							}`}
						>
							{/* Analytics */}
							{tracker.type === 0 ? (
								<CheckboxTrackerAnalytics selectedYear={selectedYear} />
							) : (
								<AmountTrackerAnalytics
									tracker={tracker}
									selectedYear={selectedYear}
								/>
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
											const trackerDate = selectedYear.days.find(
												(d) => d.dayLabel === today,
											);

											setSelectedDay(trackerDate);
											return trackerDate;
										});
										setShowModal(true);
									}}
									type='button'
									className='flex cursor-pointer items-center gap-2 rounded-md bg-white/20 px-4 py-2 text-xs whitespace-nowrap transition duration-300 *:items-center hover:bg-white/30 min-[750px]:text-base'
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
				selectedYear={selectedYear}
			/>

			{/* Confirmation when deleting a tracker */}
			<ConfirmationModal
				trackerId={trackerId}
				setTrackerId={setTrackerId}
				handleDeleteTracker={handleDeleteTracker}
			/>

			{/* Edit tracker */}
			<EditTrackerModal
				selectedTracker={selectedTracker}
				setSelectedTracker={setSelectedTracker}
				showEditModal={showEditModal}
				setShowEditModal={setShowEditModal}
				setTrackers={setTrackers}
			/>
		</>
	);
};
