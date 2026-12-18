import { useState, useEffect } from 'react';
import { LanguageContext } from './LanguageContext';

export function LanguageProvider({ children }) {
	const [lang, setLang] = useState(() => {
		if (typeof window === 'undefined') return 'pt';

		try {
			const savedLang = localStorage.getItem('lang');

			return savedLang === 'en' ? 'en' : 'pt';
		} catch {
			return 'pt';
		}
	});

	useEffect(() => {
		document.documentElement.lang = lang === 'pt' ? 'pt-PT' : 'en';

		try {
			localStorage.setItem('lang', lang);
		} catch {
			// Mantém o idioma ativo mesmo sem acesso ao localStorage.
		}
	}, [lang]);

	return <LanguageContext.Provider value={{ lang, setLang }}>{children}</LanguageContext.Provider>;
}
