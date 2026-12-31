import { Icon } from '@iconify/react';
import { isTauri } from '@tauri-apps/api/core';

export const MenuOptions = ({
	setSelectedTracker,
	setShowEditModal,
	setTrackerId,
	tracker,
	showMenuDropdown,
}) => {
	const isRunningWithTauri = isTauri();
	console.log('isRunningWithTauri: ', isRunningWithTauri);

	return (
		<div
			// ref={menuRef}
			className={`${
				showMenuDropdown
					? 'translate-y-0 opacity-100'
					: 'pointer-events-none -translate-y-2 bg-transparent opacity-0'
			} bg-bg2 absolute top-[110%] left-0 z-9999 flex w-40 flex-col rounded-sm border border-white/10 transition duration-200`}
		>
			<button
				onClick={() => {
					setSelectedTracker(tracker);
					setShowEditModal(true);
				}}
				type='button'
				title='Edit tracker'
				className='flex cursor-pointer items-center gap-2 p-1.75 transition duration-200 hover:bg-white/10'
			>
				<Icon icon='bxs:edit' className='size-4 min-[700px]:size-4.5' />
				<span>Edit tracker</span>
			</button>

			<button
				type='button'
				title='Delete tracker'
				className='flex cursor-pointer items-center gap-2 p-1.75 transition duration-200 hover:bg-white/10'
				onClick={() => setTrackerId(tracker.id)}
			>
				<Icon
					icon='akar-icons:trash-can'
					className='size-4 min-[700px]:size-4.5'
				/>
				<span>Delete tracker</span>
			</button>

			{!isRunningWithTauri && (
				<button
					type='button'
					title='Pin to your desktop'
					className='flex cursor-pointer items-center gap-2 p-1.75 transition duration-200 hover:bg-white/10'
				>
					<Icon icon='akar-icons:pin' className='size-4 min-[700px]:size-4.5' />
					<span>Pin on desktop</span>
				</button>
			)}
		</div>
	);
};
