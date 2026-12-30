import { Icon } from '@iconify/react';
import { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { HeatMap } from '../components/heat-map/HeatMap';
import { ReorderModal } from '../components/ReorderModal';
import { useTrackers } from '../contexts/TrackersContext';

export const HomePage = () => {
	const { filters } = useOutletContext<any>();
	const [trackers, setTrackers] = useTrackers();
	const [showReorderModal, setShowReorderModal] = useState(false);

	const filteredTrackers = returnFilteredTrackers();
	// filters.search.length < 2
	// 	? trackers
	// 	: trackers.filter(
	// 			(t) =>
	// 				t.name?.toLowerCase().includes(filters.search.toLowerCase()) &&
	// 				t.type === filters.type,
	// 		);
	//
	function returnFilteredTrackers() {
		let localTrackers = trackers;

		if (filters.type !== null) {
			localTrackers = localTrackers.filter((lt) => lt.type === filters.type);
		}

		if (filters.search.length > 2) {
			localTrackers = localTrackers.filter((lt) =>
				lt.name?.toLowerCase().includes(filters.search.toLowerCase()),
			);
		}

		return localTrackers;
	}

	function handleDeleteTracker(trackerId) {
		const updatedTrackers = trackers.filter((t) => t.id !== trackerId);
		setTrackers(updatedTrackers);
		localStorage.setItem('trackers', JSON.stringify(updatedTrackers));
	}

	return (
		<div className='flex min-h-0 w-full flex-1 flex-col items-center gap-5'>
			{!trackers?.length ? (
				<main className='flex flex-1 items-center justify-center md:text-xl lg:text-3xl'>
					No trackers found
				</main>
			) : (
				<main className='flex flex-col items-center justify-center gap-5 py-20'>
					<div className='flex w-full justify-end'>
						<button
							onClick={() => setShowReorderModal((prev) => !prev)}
							type='button'
							className='flex cursor-pointer items-center gap-2 rounded-sm border border-white/15 px-2 py-0.5 transition duration-200 hover:bg-white/25'
						>
							<Icon icon='uix-solid:reorder' />
							Reorder
						</button>
					</div>

					{filteredTrackers.map((tracker) => (
						<div key={tracker.id} className=''>
							<HeatMap
								tracker={tracker}
								trackers={trackers}
								setTrackers={setTrackers}
								handleDeleteTracker={handleDeleteTracker}
							/>
						</div>
					))}
				</main>
			)}

			<ReorderModal
				showModal={showReorderModal}
				hideModal={() => setShowReorderModal(false)}
				trackers={trackers}
				setTrackers={setTrackers}
			/>
		</div>
	);
};
