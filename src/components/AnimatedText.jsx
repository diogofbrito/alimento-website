import { motion } from 'framer-motion';
import { h1SlideUp, ButtonSlideUp, pFadeIn, pFadeInAfterH1 } from './animations/variants.js';

export function AnimatedH1({ children, className = '', as = 'h1', ...props }) {
	const elements = {
		h1: motion.h1,
		h2: motion.h2,
		h3: motion.h3,
		h4: motion.h4,
		h5: motion.h5,
		h6: motion.h6,
		p: motion.p,
		span: motion.span,
		div: motion.div,
	};

	const MotionTag = elements[as] || motion.h1;

	return (
		<motion.div className={`overflow-hidden inline-block ${className}`} initial='hidden' whileInView='show' viewport={{ once: true, amount: 0.2 }}>
			<MotionTag {...props} variants={h1SlideUp} className='inline-block will-change-transform' transition={{ duration: 0.1, ease: 'easeInOut' }}>
				{children}
			</MotionTag>
		</motion.div>
	);
}

export function AnimatedButton({ children, onClick, className = '', type = 'button', ...props }) {
	return (
		<motion.div className={`overflow-hidden inline-block ${className}`} initial='hidden' whileInView='show' viewport={{ once: true, amount: 0.2 }}>
			<motion.button {...props} type={type} onClick={onClick} variants={ButtonSlideUp} className='inline-block will-change-transform cursor-pointer'>
				{children}
			</motion.button>
		</motion.div>
	);
}

export function AnimatedP({ children, className = '', as = 'p', ...props }) {
	const elements = {
		p: motion.p,
		div: motion.div,
		span: motion.span,
	};

	const MotionTag = elements[as] || motion.p;

	return (
		<MotionTag {...props} variants={pFadeIn} initial='hidden' whileInView='show' viewport={{ once: true, amount: 0.2 }} className={className}>
			{children}
		</MotionTag>
	);
}

export function AnimatedPAfterH1({ children, className = '', as = 'p', ...props }) {
	const elements = {
		p: motion.p,
		div: motion.div,
		span: motion.span,
	};

	const MotionTag = elements[as] || motion.p;

	return (
		<MotionTag {...props} variants={pFadeInAfterH1} initial='hidden' whileInView='show' viewport={{ once: true, amount: 0.2 }} className={className}>
			{children}
		</MotionTag>
	);
}

export function AnimatedImage({ src, alt, className = '', style={}, onClick }) {
	return (
		<motion.img
			src={src}
			alt={alt}
			className={className}
			onClick={onClick}
			style={style}
			variants={pFadeIn}
			initial='hidden'
			whileInView='show'
			whileHover={{ opacity: 0.25, scale: 1.05 }}
			transition={{ duration: 0.5, ease: 'easeOut' }} // 👈 hover aqui
			viewport={{ once: true, amount: 0.2 }}
		/>
	);
}

export function AnimatedImage1({ src, alt, className = '', onClick, style = {} }) {
	return <motion.img src={src} alt={alt} style={style} className={className} onClick={onClick} variants={pFadeIn} initial='hidden' whileInView='show' viewport={{ once: true, amount: 0.2 }} />;
}
