import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { AnimatedH1 } from './AnimatedText';
import { HamburgerButton } from './HamburguerBtn';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { translations } from '../lang/translations';

export function Menu() {
	const [isOpen, setIsOpen] = useState(false);

	const { lang } = useLanguage();
	const t = translations[lang];

	const isEnglish = lang === 'en';

	const navigationLabel = isEnglish ? 'Main navigation' : 'Navegação principal';

	return (
		<>
			{/* HEADER */}
			<header className='fixed left-0 lg:left-5 top-0 lg:top-4 right-0 lg:right-5 z-50 mix-blend-difference text-white'>
				<div className='grid lg:grid-cols-4 grid-cols-2 lg:gap-x-[100px] uppercase tracking-[0.02em] font-[500] lg:text-[0.9rem] text-[1.1rem] items-center px-3 lg:px-0 pt-2 pb-1 lg:pb-0 lg:pt-0'>
					{/* LOGO */}
					<AnimatedH1 as='span'>
						<Link to='/' className='tracking-[0.2em]' aria-label={isEnglish ? 'Alimento Studio — Homepage' : 'Alimento Studio — Página inicial'} onClick={() => setIsOpen(false)}>
							Alimento
						</Link>
					</AnimatedH1>

					{/* HAMBURGER — MOBILE */}
					<div className='col-span-1 flex justify-end lg:hidden'>
						<HamburgerButton isOpen={isOpen} toggle={() => setIsOpen(prev => !prev)} />
					</div>

					{/* NAVIGATION — DESKTOP */}
					<nav aria-label={navigationLabel} className='col-span-3 lg:grid grid-cols-3 gap-x-[100px] hidden'>
						<div>
							<AnimatedH1 as='span'>
								<NavLink to='/projetos'>{t.nav.projects}</NavLink>
							</AnimatedH1>
						</div>

						<div>
							<AnimatedH1 as='span'>
								<NavLink to='/imaisd'>{t.nav.research}</NavLink>
							</AnimatedH1>
						</div>

						<div className='grid grid-cols-2 gap-x-[100px]'>
							<AnimatedH1 as='span'>
								<NavLink to='/press'>{t.nav.press}</NavLink>
							</AnimatedH1>

							<AnimatedH1 as='span' className='text-right'>
								<NavLink to='/sobre'>{t.nav.about}</NavLink>
							</AnimatedH1>
						</div>
					</nav>
				</div>
			</header>

			{/* NAVIGATION OVERLAY — MOBILE */}
			<AnimatePresence>
				{isOpen && (
					<motion.div
						className='fixed inset-0 z-40 bg-[rgb(255,255,255)] flex flex-col justify-end p-3 lg:hidden'
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						exit={{ opacity: 0 }}
						transition={{
							duration: 0.5,
							ease: 'easeInOut',
						}}
					>
						<motion.nav
							id='mobile-navigation'
							aria-label={navigationLabel}
							className='flex flex-col gap-1 text-[1.4rem] tracking-[0.02em] font-[500] uppercase'
							initial={{ opacity: 0, y: 6 }}
							animate={{ opacity: 1, y: 0 }}
							exit={{ opacity: 0, y: 6 }}
							transition={{
								duration: 0.5,
								ease: 'easeInOut',
							}}
						>
							{/* PROJECTS */}
							<AnimatedH1 as='span'>
								<NavLink onClick={() => setIsOpen(false)} to='/projetos'>
									{t.nav.projects}

									<ArrowUpRight size={25} strokeWidth={2} aria-hidden='true' className='inline-block align-[-3px]' />
								</NavLink>
							</AnimatedH1>

							{/* RESEARCH */}
							<AnimatedH1 as='span'>
								<NavLink onClick={() => setIsOpen(false)} to='/imaisd'>
									{t.nav.research}

									<ArrowUpRight size={25} strokeWidth={2} aria-hidden='true' className='inline-block align-[-3px]' />
								</NavLink>
							</AnimatedH1>

							{/* PRESS */}
							<AnimatedH1 as='span'>
								<NavLink onClick={() => setIsOpen(false)} to='/press'>
									{t.nav.press}

									<ArrowUpRight size={25} strokeWidth={2} aria-hidden='true' className='inline-block align-[-3px]' />
								</NavLink>
							</AnimatedH1>

							{/* ABOUT */}
							<AnimatedH1 as='span'>
								<NavLink onClick={() => setIsOpen(false)} to='/sobre'>
									{t.nav.about}

									<ArrowUpRight size={25} strokeWidth={2} aria-hidden='true' className='inline-block align-[-3px]' />
								</NavLink>
							</AnimatedH1>
						</motion.nav>
					</motion.div>
				)}
			</AnimatePresence>
		</>
	);
}
