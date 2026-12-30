export const ConfirmYearExclusion = ({
	showModal,
	selectedYearToExclude,
	hideModal,
	onConfirm,
}) => {
	console.log('selectedYearToExclude', selectedYearToExclude);

	return (
		<div
			className={`fixed inset-0 z-20 flex items-center justify-center ${!showModal ? 'pointer-events-none invisible opacity-0' : 'visible bg-black/60 pb-20 opacity-100'}`}
		>
			<div
				className={`${showModal ? 'visible min-w-90 translate-y-5 opacity-100' : 'pointer-events-none invisible h-0 -translate-y-5 overflow-hidden opacity-0'} bg-bg2 absolute z-20 flex flex-col justify-center gap-6 rounded-sm border border-white/20 px-5 pt-10 pb-6 transition duration-400`}
			>
				<h1 className='text-[19px] font-semibold'>{`Are you sure you want to exclude the year ${selectedYearToExclude?.label || '-'} ?`}</h1>
				<div className='grid w-full grid-cols-2 items-center justify-center gap-10 px-3'>
					<button
						type='button'
						onClick={hideModal}
						className='cursor-pointer rounded-md border border-white/20 px-4 py-2 font-semibold transition duration-250 hover:bg-white/5'
					>
						Cancel
					</button>
					<button
						type='button'
						onClick={() => {
							onConfirm();
							hideModal();
						}}
						className='cursor-pointer rounded-md bg-red-700 px-4 py-2 font-semibold transition duration-250 hover:bg-red-800'
					>
						Exclude
					</button>
				</div>
			</div>
		</div>
	);
};
