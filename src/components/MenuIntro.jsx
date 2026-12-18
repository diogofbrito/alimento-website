import { Link } from 'react-router-dom';
import { AnimatedH1 } from './AnimatedText';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { translations } from '../lang/translations';

export function MenuIntro() {
	const { lang, setLang } = useLanguage();
	const t = translations[lang];

	const isEnglish = lang === 'en';

	return (
		<div
			className='
				fixed inset-0 z-50
				flex flex-col justify-between
				p-3
				uppercase tracking-[0.02em] font-[500]
				mix-blend-difference text-white
				lg:left-5 lg:right-5
				lg:flex-row lg:items-center
				lg:p-0 lg:pointer-events-none
			'
		>
			<div
				className='
					contents
					lg:grid lg:grid-cols-4
					lg:text-[0.9rem]
					lg:pointer-events-auto lg:w-full
				'
			>
				{/* WEBSITE TITLE */}
				<AnimatedH1 as='h1' className='col-span-1 tracking-[0.2em] text-[1.1rem] lg:text-[0.9rem]'>
					Alimento
					<span className='sr-only'> Studio</span>
				</AnimatedH1>

				{/* NAVIGATION + LANGUAGE */}
				<div className='lg:contents'>
					<nav
						aria-label={isEnglish ? 'Main navigation' : 'Navegação principal'}
						className='
							flex flex-col gap-1
							text-[1.5rem]
							lg:col-span-3 lg:grid
							lg:grid-cols-3 lg:gap-0
							lg:text-[0.9rem]
						'
					>
						{/* PROJECTS */}
						<AnimatedH1 as='span'>
							<Link to='/projetos'>
								{t.nav.projects}

								<ArrowUpRight size={25} strokeWidth={2} aria-hidden='true' className='inline-block align-[-3px] lg:hidden' />
							</Link>
						</AnimatedH1>

						{/* RESEARCH */}
						<AnimatedH1 as='span'>
							<Link to='/imaisd'>
								{t.nav.research}

								<ArrowUpRight size={25} strokeWidth={2} aria-hidden='true' className='inline-block align-[-3px] lg:hidden' />
							</Link>
						</AnimatedH1>

						{/* PRESS + ABOUT */}
						<div className='contents lg:grid lg:grid-cols-2 lg:gap-x-[100px]'>
							<AnimatedH1 as='span'>
								<Link to='/press'>
									{t.nav.press}

									<ArrowUpRight size={25} strokeWidth={2} aria-hidden='true' className='inline-block align-[-3px] lg:hidden' />
								</Link>
							</AnimatedH1>

							<AnimatedH1 as='span' className='lg:text-right'>
								<Link to='/sobre'>
									{t.nav.about}

									<ArrowUpRight size={25} strokeWidth={2} aria-hidden='true' className='inline-block align-[-3px] lg:hidden' />
								</Link>
							</AnimatedH1>
						</div>
					</nav>

					{/* LANGUAGE SWITCHER */}
					<div className='pt-7 text-[1rem] lg:absolute lg:top-5 lg:right-0 lg:pt-0 lg:text-[0.9rem]'>
						<AnimatedH1 as='span'>
							<button type='button' onClick={() => setLang(isEnglish ? 'pt' : 'en')} aria-label={isEnglish ? 'PT — Switch to Portuguese' : 'EN — Mudar para inglês'} className='uppercase'>
								{isEnglish ? 'PT' : 'EN'}
							</button>
						</AnimatedH1>
					</div>
				</div>
			</div>
		</div>
	);
}
