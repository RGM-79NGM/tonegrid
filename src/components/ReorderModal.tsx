export const ReorderModal = ({
	openReorderModal,
	setOpenReorderModal,
	trackers,
}) => {
	return (
		<div>
			Reorder Habits
			<span>Esc</span>
			<div>
				{trackers.map((trc) => {
					return <div key={trc.id}>{trc?.name || '-'}</div>;
				})}
				Code Maple for 1 hour
			</div>
			<div>Run</div>
		</div>
	);
};
