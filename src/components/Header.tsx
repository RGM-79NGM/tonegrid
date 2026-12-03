import { Icon } from '@iconify/react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
// import logo from '../../public/logo-3.svg';

export const Header = ({ filters, setFilters }) => {
	const [showDropdown, setShowDropdown] = useState(false);
	const navigate = useNavigate();
	const trackers = JSON.parse(localStorage.getItem('trackers') || '[]').length;

	return (
		<div className='grid grid-cols-[0.2fr_2fr_1fr] items-center justify-between gap-5 bg-bg2 py-1.25 pl-[7.2%]'>
			<div className='flex w-full items-center justify-center p-2'>
				<div className='justify-self-start rounded-md bg-rose-600 px-3 py-0.5'>
					<button
						onClick={() => navigate('/')}
						type='button'
						className='cursor-pointer font-anton font-extrabold text-[#fafafaff] tracking-[0.04em] lg:text-[19px]'
					>
						MAPLe
					</button>
				</div>
			</div>

			{/* Search bar */}
			<div className='flex h-8 w-full items-center gap-2 rounded-md bg-white px-2 text-zinc-800'>
				<div className='relative'>
					<button
						onClick={() => setShowDropdown((prev) => !prev)}
						type='button'
						className='flex h-full cursor-pointer items-center gap-2 justify-self-start border-black/50 border-r pr-2 pl-1.25 font-medium text-sm'
					>
						{filters.type === null
							? 'All'
							: filters.type === 0
								? 'Checkbox'
								: 'Amount'}
						<Icon
							icon='akar-icons:triangle-down-fill'
							className='transition duration-100 sm:size-4.5 md:size-2 lg:size-2 xl:size-3'
						/>
					</button>

					{/* Dropdown */}
					<div
						className={`
							${
								showDropdown
									? 'visible translate-y-1 opacity-100'
									: '-translate-y-1 pointer-events-none invisible opacity-0'
							}transition -left-2 absolute top-7 z-50 min-w-35 duration-250 ease-in-out `}
					>
						<ul className='*:justify-baseline rounded-sm border border-white/10 bg-bg2 text-base1 *:flex *:w-full *:cursor-pointer *:p-2'>
							<button
								onClick={() => {
									if (filters.type === null) {
										setShowDropdown(false);
										return;
									}

									setFilters((prev) => ({ ...prev, type: null }));
									setShowDropdown(false);
								}}
								type='button'
								className='transition duration-200 hover:bg-white/10'
							>
								All
							</button>
							<button
								onClick={() => {
									if (filters.type === 0) {
										setShowDropdown(false);
										return;
									}

									setFilters((prev) => ({ ...prev, type: 0 }));
									setShowDropdown(false);
								}}
								type='button'
								className='transition duration-200 hover:bg-white/10'
							>
								Checkbox
							</button>
							<button
								onClick={() => {
									if (filters.type === 1) {
										setShowDropdown(false);
										return;
									}

									setFilters((prev) => ({ ...prev, type: 1 }));
									setShowDropdown(false);
								}}
								type='button'
								className='transition duration-200 hover:bg-white/10'
							>
								Amount
							</button>{' '}
						</ul>
					</div>
				</div>
				<input
					value={filters.search}
					onChange={(e) =>
						setFilters((prev) => ({ ...prev, search: e.target.value }))
					}
					type='text'
					placeholder='Search trackers'
					className='w-full border-0 px-2 py-1.25 text-sm outline-none focus:ring-0'
				/>
				<button type='button' className='px-2'>
					<Icon icon='akar-icons:search' className='size-4 text-zinc-500' />
				</button>
			</div>

			{/* Right icons */}
			<div className='flex items-center gap-2'>
				<button
					title='Create new tracker'
					onClick={() => {
						navigate('/create-habit');
					}}
					type='button'
					className='flex h-10 cursor-pointer items-center justify-center gap-1.25 rounded-full px-3 font-medium text-sm transition duration-250 hover:bg-white/10'
				>
					<Icon icon='boxicons:grid-plus-filled' className='size-5 lg:size-5' />
				</button>

				<button
					onClick={() => navigate('/')}
					type='button'
					className='flex h-10 cursor-pointer items-center justify-center gap-1.25 rounded-full px-3 uppercase transition duration-250 hover:bg-white/10'
				>
					<span className='pt-1 font-semibold text-[13px]'>Trackerlist</span>
					<span className='rounded-full bg-rose-600 px-2 py-px font-bold text-xs'>
						{trackers > 0 ? String(trackers).padStart(2, '0') : 0}
					</span>
				</button>

				<button
					type='button'
					className='flex h-10 cursor-pointer items-center justify-center gap-1.25 rounded-full px-3 font-medium text-sm transition duration-250 hover:bg-white/10'
				>
					<Icon
						icon='boxicons:user-circle-filled'
						onClick={() => navigate('/settings')}
						className='size-5 cursor-pointer transition duration-100 sm:size-4.5 lg:size-6 xl:size-6.5'
					/>
					<span>yvy</span>
					<div>
						<Icon
							icon='akar-icons:triangle-down-fill'
							onClick={() => navigate('/settings')}
							className='cursor-pointer transition duration-100 sm:size-4.5 md:size-2 lg:size-2 xl:size-3'
						/>
					</div>
				</button>
			</div>
		</div>
	);
};
