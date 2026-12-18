import { useState, useEffect } from 'react';
import sanityClient from '../SanityClient.js';
import { motion } from 'framer-motion';
import { PRESS_QUERY } from '../lib/sanity.queries';
import { SanityImage } from '../components/SanityImage.jsx';
import { useLanguage } from '../hooks/useLanguage';
export function Press() {
	const [press, setPress] = useState([]);
	const [hoverIndex, setHoverIndex] = useState(null);
	const [hoverPos, setHoverPos] = useState({
		top: 0,
		left: 0,
	});

	const { lang } = useLanguage();
	const isEnglish = lang === 'en';

	// Fetch Press
	useEffect(() => {
		let cancelled = false;

		const fetchPress = async () => {
			try {
				const data = await sanityClient.fetch(PRESS_QUERY);

				if (cancelled) return;

				setPress(data || []);
			} catch (error) {
				if (cancelled) return;

				console.error('Erro ao buscar Press:', error.message);
			}
		};

		fetchPress();

		return () => {
			cancelled = true;
		};
	}, []);

	// Image preview
	const showPreview = (element, index) => {
		const rect = element.getBoundingClientRect();

		setHoverIndex(index);

		setHoverPos({
			top: rect.bottom + 10,
			left: rect.left,
		});
	};

	const hidePreview = () => {
		setHoverIndex(null);
	};

	return (
		<>
			{/* PAGE TITLE */}
			<h1 className='sr-only'>{isEnglish ? 'Press' : 'Imprensa'}</h1>

			{/* PRESS LIST */}
			<ul className='list-none m-0 px-3 lg:px-5 pt-[70px] lg:pt-[100px] lg:pb-5 lg:grid lg:grid-cols-2 lg:gap-x-[100px]'>
				{press.map((item, index) => {
					const href = item.pdfUrl || item.link;
					const isPDF = Boolean(item.pdfUrl);

					return (
						<motion.li
							key={item._id}
							initial={{ opacity: 0, y: 10 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{
								duration: 0.6,
								ease: 'easeInOut',
								delay: index * 0.05,
							}}
							className='py-1.5 border-b border-dashed border-black/100'
							onMouseEnter={e => showPreview(e.currentTarget, index)}
							onMouseLeave={hidePreview}
							onFocus={e => showPreview(e.currentTarget, index)}
							onBlur={hidePreview}
							onKeyDown={e => {
								if (e.key === 'Escape') {
									hidePreview();
								}
							}}
						>
							{href ? (
								<a
									href={href}
									target='_blank'
									rel='noopener noreferrer'
									className='flex justify-between gap-12 lg:gap-0 lg:items-center text-[0.85rem] tracking-[0.03em] hover:underline focus-visible:underline transition-opacity duration-300 ease-in-out'
								>
									<span className='font-[500] uppercase'>
										{item.title}

										<span className='sr-only'>
											{isPDF && ' (PDF)'}
											{isEnglish ? ' (opens in a new tab)' : ' (abre num novo separador)'}
										</span>
									</span>

									<time dateTime={String(item.year)} className='font-[400]'>
										{item.year}
									</time>
								</a>
							) : (
								<div className='flex justify-between gap-12 lg:gap-0 lg:items-center text-[0.85rem] opacity-40 tracking-[0.03em]'>
									<span className='font-[500] uppercase'>{item.title}</span>

									<time dateTime={String(item.year)} className='font-[400]'>
										{item.year}
									</time>
								</div>
							)}
						</motion.li>
					);
				})}
			</ul>

			{/* IMAGE PREVIEW */}
			{hoverIndex !== null && press[hoverIndex]?.placeholderImage && (
				<div
					aria-hidden='true'
					className='hidden md:block fixed -z-2 pointer-events-none'
					style={{
						top: hoverPos.top,
						left: hoverPos.left,
					}}
				>
					<SanityImage image={press[hoverIndex].placeholderImage} preset='pressThumb' alt='' className='w-[300px]' imgClassName='w-full h-auto object-cover' loading='eager' sizes='300px' />
				</div>
			)}
		</>
	);
}
