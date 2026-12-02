import { Icon } from '@iconify/react';

export const MenuOptions = ({
	setSelectedTracker,
	setShowEditModal,
	setTrackerId,
	tracker,
	showMenuDropdown,
}) => {
	return (
		<div
			className={`${
				showMenuDropdown
					? 'translate-y-0 opacity-100'
					: '-translate-y-2 pointer-events-none bg-transparent opacity-0'
			} absolute top-[105%] left-0 z-50 flex w-40 flex-col rounded-sm border border-white/10 bg-bg2 py-1.5 transition duration-200`}
		>
			<button
				type='button'
				title='Delete tracker'
				className='cursor-pointer rounded-full p-1.75 transition duration-200 hover:bg-white/10'
			>
				<Icon
					icon='bxs:edit'
					onClick={() => {
						setSelectedTracker(tracker);
						setShowEditModal(true);
					}}
					className='size-4 min-[700px]:size-4.5'
				/>
			</button>
			<button
				type='button'
				title='Delete tracker'
				className='cursor-pointer rounded-full p-1.75 transition duration-200 hover:bg-white/10'
			>
				<Icon
					icon='akar-icons:trash-can'
					// onClick={() => handleDeleteTracker(tracker.id)}
					onClick={() => setTrackerId(tracker.id)}
					className='size-4 min-[700px]:size-4.5'
				/>
			</button>

			<button
				type='button'
				title='Pin to your desktop'
				className='cursor-pointer rounded-full p-1.75 transition duration-200 hover:bg-white/10'
			>
				<Icon icon='akar-icons:pin' className='size-4 min-[700px]:size-4.5' />
			</button>
		</div>
	);
};
