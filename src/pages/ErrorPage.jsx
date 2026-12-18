import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { AnimatedH1, AnimatedPAfterH1 } from '../components/AnimatedText';
import { useLanguage } from '../hooks/useLanguage';

export function ErrorPage() {
	const { lang } = useLanguage();
	const isEnglish = lang === 'en';

	return (
		<section
			aria-labelledby='error-title'
			className='
				grid grid-cols-1
				lg:grid-cols-4 lg:gap-x-[100px]
				pt-[120px] lg:pt-[210px]
				px-3 lg:px-5
				pb-12 text-black
			'
		>
			<div className='lg:col-start-3 lg:col-end-5 tracking-wide leading-[1.3]'>
				{/* ERROR TITLE */}
				<AnimatedH1 as='h1' id='error-title' className='font-[500] text-[1.2rem]'>
					404
					<span className='sr-only'>{isEnglish ? ' — Page not found' : ' — Página não encontrada'}</span>
				</AnimatedH1>

				{/* ERROR DESCRIPTION */}
				<div className='mt-6 flex flex-col gap-3'>
					<AnimatedPAfterH1 className='font-[500]'>{isEnglish ? 'Page not found.' : 'Página não encontrada.'}</AnimatedPAfterH1>

					<AnimatedPAfterH1>
						{isEnglish ? 'The page you are looking for may have been moved or is no longer available.' : 'A página que procuras poderá ter sido movida ou já não estar disponível.'}
					</AnimatedPAfterH1>
				</div>

				{/* NAVIGATION */}
				<nav aria-label={isEnglish ? 'Alternative navigation' : 'Navegação alternativa'} className='mt-[40px] flex flex-col items-start gap-1'>
					<AnimatedPAfterH1>
						<Link to='/' className='underline transition hover:opacity-60'>
							{isEnglish ? 'Homepage' : 'Página inicial'}

							<ArrowUpRight size={16} strokeWidth={1.5} aria-hidden='true' className='inline-block align-[-2px]' />
						</Link>
					</AnimatedPAfterH1>

					<AnimatedPAfterH1>
						<Link to='/projetos' className='underline transition hover:opacity-60'>
							{isEnglish ? 'Projects' : 'Projetos'}

							<ArrowUpRight size={16} strokeWidth={1.5} aria-hidden='true' className='inline-block align-[-2px]' />
						</Link>
					</AnimatedPAfterH1>
				</nav>
			</div>
		</section>
	);
}
