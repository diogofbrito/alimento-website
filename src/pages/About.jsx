import { useState, useEffect, useRef } from 'react';
import sanityClient from '../SanityClient.js';
import { AnimatedPAfterH1, AnimatedH1 } from '../components/AnimatedText.jsx';
import { PortableText } from '@portabletext/react';
import { portableTextComponents } from '../components/Paragraph.jsx';
import { useLanguage } from '../hooks/useLanguage';
import bg from '../assets/patricia222.jpg';
import spin from '../assets/logo_bw.png';
import { ABOUT_QUERY } from '../lib/sanity.queries.js';

export function About() {
	const [about, setAbout] = useState(null);
	const overlayRef = useRef(null);

	const { lang } = useLanguage();
	const isEnglish = lang === 'en';

	const cont = isEnglish ? (about?.contentEN?.length ? about.contentEN : about?.content) : about?.content;

	const backgroundImage = about?.backgroundImage?.asset?.url || bg;

	const backgroundAlt = about?.backgroundImage?.asset?.url ? about.backgroundImage.alt ?? '' : 'Patrícia Gabriel';

	// Fetch About
	useEffect(() => {
		let cancelled = false;

		const fetchAbout = async () => {
			try {
				const data = await sanityClient.fetch(ABOUT_QUERY);

				if (cancelled) return;

				setAbout(data);
			} catch (error) {
				if (cancelled) return;

				console.error('Erro ao buscar About:', error.message);
			}
		};

		fetchAbout();

		return () => {
			cancelled = true;
		};
	}, []);

	// Mobile background overlay
	useEffect(() => {
		const overlay = overlayRef.current;

		if (!overlay) return;

		const mediaQuery = window.matchMedia('(min-width: 1024px)');

		let frameId = null;

		const updateOverlay = () => {
			frameId = null;

			if (mediaQuery.matches) {
				overlay.style.opacity = '0';
				return;
			}

			const maxDarkness = 0.5;
			const fadeDistance = window.innerHeight * 0.5;

			const progress = Math.min(Math.max(window.scrollY / fadeDistance, 0), 1);

			overlay.style.opacity = String(progress * maxDarkness);
		};

		const handleScroll = () => {
			if (frameId !== null) return;

			frameId = requestAnimationFrame(updateOverlay);
		};

		updateOverlay();

		window.addEventListener('scroll', handleScroll, {
			passive: true,
		});

		window.addEventListener('resize', handleScroll);

		return () => {
			window.removeEventListener('scroll', handleScroll);
			window.removeEventListener('resize', handleScroll);

			if (frameId !== null) {
				cancelAnimationFrame(frameId);
			}
		};
	}, []);

	return (
		<div className='relative min-h-screen'>
			{/* PAGE TITLE */}
			<h1 className='sr-only'>{isEnglish ? 'About Alimento Studio' : 'Sobre o Alimento Studio'}</h1>

			{/* BACKGROUND IMAGE */}
			<img
				src={backgroundImage}
				alt={backgroundAlt}
				loading='eager'
				fetchPriority='high'
				className='fixed inset-0 w-full h-full object-cover object-[12%_center] lg:object-left-top pointer-events-none -z-10'
			/>

			{/* MOBILE OVERLAY */}
			<div ref={overlayRef} aria-hidden='true' className='fixed inset-0 bg-black opacity-0 pointer-events-none -z-10 lg:hidden' />

			{/* MOBILE SPACING */}
			<div aria-hidden='true' className='h-[70vh] lg:hidden' />

			{/* CONTENT */}
			<div className='relative z-10 lg:pt-[210px] lg:pb-4 lg:grid lg:grid-cols-4 lg:gap-x-[100px]'>
				<div className='p-3 text-white lg:col-start-3 lg:col-span-2 lg:p-0 lg:pr-3 2xl:pr-[150px]'>
					{/* INTRODUCTION */}
					<AnimatedPAfterH1 as='div' className='tracking-wide leading-[1.3] lg:pt-[1rem]'>
						<PortableText value={cont ?? []} components={portableTextComponents} />
					</AnimatedPAfterH1>

					{/* CONTACTS */}
					<section className='mt-[40px] flex flex-col' aria-labelledby='about-contacts'>
						<AnimatedH1 as='h2' id='about-contacts' className='font-[500] text-[0.85rem]'>
							{isEnglish ? 'Contacts' : 'Contactos'}
						</AnimatedH1>

						<address className='not-italic flex flex-col'>
							<AnimatedPAfterH1>
								<a href='mailto:hello@alimento.studio' className='underline transition hover:opacity-60'>
									E-mail
								</a>
							</AnimatedPAfterH1>

							<AnimatedPAfterH1>
								<a href='https://www.instagram.com/alimento_______' className='underline transition hover:opacity-60' target='_blank' rel='noopener noreferrer'>
									Instagram
								</a>
							</AnimatedPAfterH1>
						</address>
					</section>

					{/* SPIN-OFF LOGO */}
					<div className='pt-6'>
						<AnimatedPAfterH1 as='div'>
							<img src={spin} className='w-[100px] pointer-events-none pb-4' alt={isEnglish ? 'Spin-off logo' : 'Logótipo Spin-off'} />
						</AnimatedPAfterH1>

						{/* CREDITS */}
						<dl className='flex flex-wrap gap-12 pt-3'>
							<div className='flex flex-col'>
								<dt>
									<AnimatedH1 as='span' className='font-[500] text-[0.85rem]'>
										{isEnglish ? 'Photography' : 'Fotografia'}
									</AnimatedH1>
								</dt>

								<dd>
									<AnimatedPAfterH1>
										<a href='https://www.estrada345.com' className='underline transition hover:opacity-60' target='_blank' rel='noopener noreferrer'>
											Filipa Gambino
										</a>
									</AnimatedPAfterH1>
								</dd>
							</div>

							<div className='flex flex-col'>
								<dt>
									<AnimatedH1 as='span' className='font-[500] text-[0.85rem]'>
										Website
									</AnimatedH1>
								</dt>

								<dd>
									<AnimatedPAfterH1>
										<a href='https://www.diogobrito.xyz' className='underline transition hover:opacity-60' target='_blank' rel='noopener noreferrer'>
											Diogo Brito
										</a>
									</AnimatedPAfterH1>
								</dd>
							</div>
						</dl>
					</div>
				</div>
			</div>
		</div>
	);
}
