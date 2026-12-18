import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatedH1 } from '../components/AnimatedText';
import { motion } from 'framer-motion';
import sanityClient from '../SanityClient';
import { WORKS_QUERY } from '../lib/sanity.queries';
import { SanityImage } from '../components/SanityImage';
import { useLanguage } from '../hooks/useLanguage';

function useIsDesktop() {
	const [isDesktop, setIsDesktop] = useState(false);

	useEffect(() => {
		const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
		setIsDesktop(mq.matches);

		const handler = e => setIsDesktop(e.matches);
		mq.addEventListener('change', handler);

		return () => mq.removeEventListener('change', handler);
	}, []);

	return isDesktop;
}

function sortProjects(a, b) {
	const yearA = Number(a.year) || 0;
	const yearB = Number(b.year) || 0;

	if (yearB !== yearA) return yearB - yearA;

	const hasSortDateA = Boolean(a.sortDate);
	const hasSortDateB = Boolean(b.sortDate);

	if (hasSortDateA && hasSortDateB) {
		return new Date(b.sortDate).getTime() - new Date(a.sortDate).getTime();
	}

	if (hasSortDateA && !hasSortDateB) return -1;
	if (!hasSortDateA && hasSortDateB) return 1;

	return String(b._id).localeCompare(String(a._id));
}

const movingImageVariants = {
	rest: { x: '0%' },
	hover: { x: '100%' },
};

const img1Variants = {
	rest: { opacity: 1 },
	hover: { opacity: 0 },
};

const img2Variants = {
	rest: { opacity: 0 },
	hover: { opacity: 1 },
};

export function Works() {
	const [projetos, setProjetos] = useState([]);
	const isDesktop = useIsDesktop();
	const location = useLocation();
	const hasRestoredScroll = useRef(false);
	const { lang } = useLanguage();

	useEffect(() => {
		const fetchProjetos = async () => {
			try {
				const data = await sanityClient.fetch(WORKS_QUERY);
				const sorted = (data || []).slice().sort(sortProjects);
				setProjetos(sorted);
			} catch (error) {
				console.error('Erro ao buscar Projetos:', error.message);
			}
		};

		fetchProjetos();
	}, []);

	useEffect(() => {
		const savedScroll = location.state?.scrollY;

		if (typeof savedScroll !== 'number') return;
		if (!projetos.length) return;
		if (hasRestoredScroll.current) return;

		hasRestoredScroll.current = true;

		requestAnimationFrame(() => {
			window.scrollTo({
				top: savedScroll,
				behavior: 'auto',
			});
		});
	}, [location.state, projetos]);

	return (
		<div className='w-full lg:px-5 px-3 pt-[60px] lg:pt-[100px] lg:pb-12'>
			<h1 className='sr-only'>{lang === 'en' ? 'Projects' : 'Projetos'}</h1>

			<ul className='grid lg:grid-cols-4 gap-x-[100px] lg:gap-y-[80px] gap-y-[70px] list-none m-0 p-0'>
				{projetos.map(item => {
					const hasImg2 = isDesktop && item.img2?.asset;
					const title = lang === 'en' ? item.titleEN || item.title : item.title;
					const tipo = lang === 'en' ? item.tipoEN || item.tipo : item.tipo;

					return (
						<li key={item._id} className='col-span-2'>
							<Link to={`/projetos/${item.slug}`} state={{ scrollY: window.scrollY }} className='block'>
								<motion.div className='relative h-[190px] md:h-[300px] lg:h-[190px] xl:h-[300px]' initial='rest' animate='rest' whileHover={hasImg2 ? 'hover' : undefined}>
									<div className='grid grid-cols-2 h-full w-full'>
										<div className='relative h-full w-full flex items-center uppercase opacity-50 text-[0.8rem] font-[500] tracking-[0.03em]' />
										<div className='relative h-full w-full' />

										<motion.div className='absolute top-0 left-0 h-full w-1/2 overflow-hidden' variants={movingImageVariants} transition={{ duration: 0.5, ease: 'easeOut' }}>
											<motion.div className='absolute inset-0' variants={img1Variants} transition={{ duration: 0.5, ease: 'easeOut' }}>
												<SanityImage
													image={item.img1}
													preset='workCard'
													alt={title || ''}
													className='w-full h-full'
													imgClassName='w-full h-full object-cover'
													loading='eager'
													sizes='(max-width: 1023px) 50vw, 25vw'
												/>
											</motion.div>

											{hasImg2 && (
												<motion.div className='absolute inset-0' variants={img2Variants} transition={{ duration: 0.5, ease: 'easeOut' }}>
													<SanityImage image={item.img2} preset='workHover' alt={title || ''} className='w-full h-full' imgClassName='w-full h-full object-cover' loading='lazy' sizes='25vw' />
												</motion.div>
											)}
										</motion.div>
									</div>

									<div className='lg:mt-2 mt-4 flex justify-between items-start text-[0.85rem] tracking-[0.03em] uppercase'>
										<div className='flex flex-col lg:max-w-[70%] font-[500]'>
											<AnimatedH1 as='h2'>{title}</AnimatedH1>

											{tipo && <AnimatedH1 as='span' className='font-[400] text-[0.7rem] '>{tipo}</AnimatedH1>}
										</div>

										{item.year && <AnimatedH1 as='span'>{item.year}</AnimatedH1>}
									</div>
								</motion.div>
							</Link>
						</li>
					);
				})}
			</ul>
		</div>
	);
}
