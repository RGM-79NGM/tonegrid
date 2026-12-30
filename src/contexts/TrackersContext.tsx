import {
	createContext,
	type ReactNode,
	useContext,
	useEffect,
	useState,
} from 'react';
import type { Tracker } from '../types/tracker';

function useTrackersState() {
	const [trackers, setTrackers] = useState<Tracker[]>(() => {
		try {
			return JSON.parse(localStorage.getItem('trackers') ?? '[]');
		} catch {
			return [];
		}
	});

	// Save trackers in every save
	useEffect(() => {
		localStorage.setItem('trackers', JSON.stringify(trackers));
	}, [trackers]);

	return [trackers, setTrackers] as const;
}

const TrackersContext = createContext<ReturnType<
	typeof useTrackersState
> | null>(null);

export function TrackersProvider({ children }: { children: ReactNode }) {
	const value = useTrackersState();
	return (
		<TrackersContext.Provider value={value}>
			{children}
		</TrackersContext.Provider>
	);
}

export function useTrackers() {
	const context = useContext(TrackersContext);
	if (!context)
		throw new Error('useTrackers must be used inside TrackersProvider');
	return context;
}
