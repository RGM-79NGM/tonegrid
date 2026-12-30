import { Icon } from '@iconify/react';
import { motion } from 'motion/react';
import { useEffect } from 'react';
import { themes } from '../constants/themes';
import { useTrackers } from '../contexts/TrackersContext';

export const ReorderModal = ({ showModal, hideModal }) => {
	const [trackers, setTrackers] = useTrackers();
	const localTrackers = [...trackers];

	function handleMoveTracker({ direction, index }) {
		console.log('reorder function called');

		if (
			(index === 0 && direction === 'up') ||
			(index === localTrackers.length - 1 && direction === 'down')
		) {
			return;
		}

		// Direction 'up' moves the item to the previous position
		if (direction === 'up') {
			const itemMovedUp = localTrackers[index];
			const itemMovedDown = localTrackers[index - 1];

			// setLocalTrackers();

			localTrackers[index - 1] = itemMovedUp;
			localTrackers[index] = itemMovedDown;

			console.log(
				'Those are the localTrackers when moving up: ',
				localTrackers,
			);
		}

		// Direction 'down' move the item to the next position
		if (direction === 'down') {
			const itemMovedDown = localTrackers[index];
			const itemMovedUp = localTrackers[index + 1];

			localTrackers[index + 1] = itemMovedDown;
			localTrackers[index] = itemMovedUp;

			console.log(
				'Those are the localTrackers when moving down: ',
				localTrackers,
			);
		}

		console.log('reordered trackers: ', localTrackers);
		setTrackers(localTrackers);
		localStorage.setItem('trackers', JSON.stringify(localTrackers));
	}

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

	return (
		<div
			className={`fixed inset-0 z-10 flex items-center justify-center ${!showModal ? 'pointer-events-none invisible opacity-0' : 'visible bg-black/60 opacity-100'}`}
		>
			<div
				className={`${showModal ? 'visible min-w-130 translate-y-5 opacity-100' : 'pointer-events-none invisible h-0 -translate-y-5 overflow-hidden opacity-0'} bg-bg2 absolute z-20 flex flex-col gap-5 rounded-sm border border-white/20 p-4 transition duration-400`}
			>
				<header className='itesm-center flex justify-between'>
					<h2 className='text-lg'>Reorder Habits</h2>
					<button
						onClick={() => hideModal()}
						type='button'
						className='cursor-pointer rounded-md bg-white/10 px-1.5 py-px text-xs font-semibold transition duration-150 hover:-translate-y-0.5'
					>
						Esc
					</button>
				</header>

				<main className='flex flex-col gap-2 p-2'>
					{trackers.map((trc, i) => {
						const colorTheme = trc ? themes[trc.colorTheme] : themes.terminal;

						return (
							<motion.div
								key={trc.id}
								layout
								transition={{
									type: 'spring',
									stiffness: 350,
									damping: 30,
								}}
								className='flex items-center justify-between'
							>
								<div className='flex items-center gap-3'>
									<div
										style={{ backgroundColor: colorTheme?.highlight }}
										className='size-3 rounded-xs'
									/>

									<span>{trc?.name || '-'}</span>
								</div>

								<div className='flex items-center gap-2'>
									<button
										type='button'
										onClick={() =>
											handleMoveTracker({ direction: 'up', index: i })
										}
										className='flex cursor-pointer items-center rounded-sm border border-white/20 px-3 py-1.5 transition duration-200 hover:bg-white/10'
									>
										<Icon icon='akar-icons:triangle-up' />
									</button>
									<button
										type='button'
										onClick={() =>
											handleMoveTracker({ direction: 'down', index: i })
										}
										className='flex cursor-pointer items-center rounded-sm border border-white/20 px-3 py-1.5 transition duration-200 hover:bg-white/10'
									>
										<Icon icon='akar-icons:triangle-down' />
									</button>
								</div>
							</motion.div>
						);
					})}
				</main>
			</div>
		</div>
	);
};
