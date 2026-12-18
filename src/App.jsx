import React, { useState, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { IntroLoader } from './components/IntroLoader';
import { AnimatePresence } from 'framer-motion';
import { Analytics } from '@vercel/analytics/react';
import { Menu } from './components/Menu';

function App() {
	const location = useLocation();

	const [showLoader, setShowLoader] = useState(false);
	const [isFirstLoad, setIsFirstLoad] = useState(true);
	const [revealHome, setRevealHome] = useState(false);
	const [startHomeCarousel, setStartHomeCarousel] = useState(false);

	// Route identification
	const isHome = location.pathname === '/';
	const isWorkSingle = /^\/projetos\/[^/]+$/.test(location.pathname);
	const isIPlusDSingle = /^\/imaisd\/[^/]+$/.test(location.pathname);
	const isIPlusD = location.pathname === '/imaisd';

	// Global navigation visibility
	const showMenu = !isHome && !isWorkSingle && !isIPlusDSingle && !isIPlusD;

	// Homepage intro loader
	useEffect(() => {
		if (location.pathname === '/' && isFirstLoad) {
			setShowLoader(true);
			setRevealHome(false);
			setStartHomeCarousel(false);
		} else {
			setShowLoader(false);
		}
	}, [location.pathname, isFirstLoad]);

	return (
		<>
			{/* GLOBAL NAVIGATION */}
			{showMenu && <Menu />}

			{/* MAIN CONTENT */}
			<main id='main-content' tabIndex={-1} style={isHome && showLoader ? { opacity: revealHome ? 1 : 0 } : undefined}>
				<Outlet context={{ startHomeCarousel }} />
			</main>

			{/* VERCEL ANALYTICS */}
			<Analytics />

			{/* INTRO LOADER */}
			<AnimatePresence>
				{showLoader && (
					<IntroLoader
						onFadeStart={() => {
							setRevealHome(true);
							setStartHomeCarousel(true);
						}}
						onFinish={() => {
							setShowLoader(false);
							setIsFirstLoad(false);
						}}
					/>
				)}
			</AnimatePresence>
		</>
	);
}

export default App;
