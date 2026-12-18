import { useNavigate } from 'react-router-dom';
import { AnimatedH1, AnimatedButton } from '../components/AnimatedText';
import { useLanguage } from '../hooks/useLanguage';
import { translations } from '../lang/translations.js';

export function HeaderSingleWork({ title, currentIndex, isListOpen, isInfoOpen, totalImages, onToggleList, onToggleInfo }) {
	const navigate = useNavigate();
	const { lang } = useLanguage();
	const t = translations[lang];

	const handleClose = () => {
		if (window.history.length > 1) {
			navigate(-1);
		} else {
			navigate('/projetos');
		}
	};

	return (
		<header
			className='
				z-90 m-3 grid grid-cols-3
				tracking-[0.02em] font-[500]
				text-[1rem] leading-5 uppercase
				lg:fixed lg:w-full lg:left-0 lg:right-0
				lg:top-4 lg:m-0 lg:px-5
				lg:grid-cols-4 lg:gap-x-[100px]
				lg:text-[0.9rem] lg:leading-normal
				lg:mix-blend-difference lg:text-white
			'
		>
			{/* PROJECT TITLE */}
			<div className='col-span-2 lg:col-span-1'>
				<AnimatedH1 as='h1'>{title}</AnimatedH1>
			</div>

			{/* CLOSE — MOBILE */}
			<div className='col-span-1 text-right lg:hidden'>
				<AnimatedButton type='button' onClick={handleClose}>
					{t.header.close}
				</AnimatedButton>
			</div>

			{/* IMAGE COUNTER — DESKTOP */}
			<div className='hidden lg:block lg:col-span-1'>
				<AnimatedH1 as='span'>
					{t.header.image}: {currentIndex + 1}/{totalImages}
				</AnimatedH1>
			</div>

			{/* LIST — DESKTOP */}
			<div className='hidden lg:block lg:col-span-1'>
				<AnimatedButton type='button' onClick={onToggleList} aria-expanded={isListOpen} aria-controls='project-list'>
					{isListOpen ? t.header.slider : t.header.list}
				</AnimatedButton>
			</div>

			{/* INFO + CLOSE — DESKTOP */}
			<div className='hidden lg:col-span-1 lg:flex lg:justify-between'>
				<AnimatedButton type='button' onClick={onToggleInfo} aria-expanded={isInfoOpen} aria-controls='project-info'>
					{isInfoOpen ? t.header.infoClose : t.header.infoOpen}
				</AnimatedButton>

				<AnimatedButton type='button' onClick={handleClose} className='text-right'>
					{t.header.close}
				</AnimatedButton>
			</div>

			{/* CONTROLS — MOBILE */}
			<div className='col-span-3 flex justify-between pt-3 lg:hidden'>
				<AnimatedButton type='button' onClick={onToggleList} aria-expanded={isListOpen} aria-controls='project-list'>
					{isListOpen ? t.header.slider : t.header.list}
				</AnimatedButton>

				<AnimatedH1 as='span'>
					{t.header.image}: {currentIndex + 1}/{totalImages}
				</AnimatedH1>

				<AnimatedButton type='button' onClick={onToggleInfo} aria-expanded={isInfoOpen} aria-controls='project-info'>
					{isInfoOpen ? t.header.infoClose : t.header.infoOpen}
				</AnimatedButton>
			</div>
		</header>
	);
}
