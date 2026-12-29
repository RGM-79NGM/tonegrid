import { Route, Routes } from 'react-router-dom';
import { CreateTracker } from './pages/CreateTrackerPage';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { RootLayout } from './pages/RootLayout';
import { SettingsPage } from './pages/SettingsPage';

export const App = () => (
	<Routes>
		<Route path='/' element={<RootLayout />}>
			<Route index element={<HomePage />} />
			<Route path='/settings' element={<SettingsPage />} />
			<Route path='/create-habit' element={<CreateTracker />} />
			<Route path='/*' element={<NotFoundPage />} />
		</Route>
	</Routes>
);
