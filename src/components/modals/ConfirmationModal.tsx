export const ConfirmationModal = ({
	trackerId,
	setTrackerId,
	handleDeleteTracker,
}) => {
	return (
		<div
			className={`${!trackerId ? 'invisible h-0 w-0 opacity-0 ' : 'visible fixed top-0 right-0 bottom-0 left-0 z-10 flex h-dvh w-dvw items-center justify-center bg-black/60 opacity-100'}`}
		>
			<div
				className={`${trackerId ? 'visible min-w-100 translate-y-5 opacity-100' : '-trasnlate-y-5 h-0 opacity-0'} rouded-md invisible absolute z-20 flex flex-col gap-3 rounded-sm border border-white/20 bg-bg2 p-4 transition duration-400`}
			>
				{trackerId && (
					<div className='flex flex-col items-center gap-2 px-5 py-3'>
						<div>Are you sure you want to delete this tracker?</div>
						<div className='flex gap-10 pt-10 pb-2 *:cursor-pointer'>
							<button
								onClick={() => setTrackerId(null)}
								type='button'
								className='w-24 rounded-sm p-2 transition duration-150 hover:bg-zinc-700/20'
							>
								Cancel
							</button>
							<button
								onClick={() => {
									handleDeleteTracker(trackerId);
									setTrackerId(null);
								}}
								type='button'
								className='hover:brightne w-24 rounded-sm bg-zinc-800 px-4 py-2 transition duration-150 hover:brightness-110'
							>
								Delete
							</button>
						</div>
					</div>
				)}
			</div>
		</div>
	);
};
