export const Background = () => {
	return (
		<div className=''>
			<div className='grid auto-rows-fr grid-cols-20'>
				{Array.from({ length: 50 }, (_, i) => i).map((item) => (
					<div key={item} className='border border-white/20' />
				))}
			</div>
		</div>
	);
};
