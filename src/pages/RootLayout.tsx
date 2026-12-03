import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';

export const RootLayout = () => {
	const [filters, setFilters] = useState({
		search: '',
		type: null,
	});

	return (
		<div className='flex min-h-screen flex-col gap-1'>
			<div className='flex min-h-dvh flex-col'>
				<Header filters={filters} setFilters={setFilters} />

				<main className='flex flex-1 flex-col'>
					<Outlet context={{ filters }} />
				</main>
			</div>
			<Footer />
		</div>
	);
};
