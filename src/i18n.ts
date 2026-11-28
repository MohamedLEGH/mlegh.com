export const languages = {
	fr: 'Français',
	en: 'English',
} as const;

export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'fr';

export const ui = {
	fr: {
		'nav.home': 'Accueil',
		'nav.blog': 'Blog',
		'nav.cv': 'CV',
		'nav.about': 'À propos',
		'footer.rights': 'Tous droits réservés.',
		'lang.switch': 'English',
		'lang.switchLabel': 'Lire ce site en anglais',
		'home.intro':
			'Bienvenue sur le site web de Mohamed Amine LEGHERABA, docteur-ingénieur en informatique.',
		'home.description':
			'Le site web de Mohamed Amine LEGHERABA, docteur-ingénieur en informatique.',
		'about.title': 'À propos | Mohamed Amine LEGHERABA',
		'about.description':
			'Mohamed Amine LEGHERABA, docteur-ingénieur en informatique : recherche, parcours et contact.',
		'cv.title': 'CV | Mohamed Amine LEGHERABA',
		'cv.description': 'Curriculum Vitae de Mohamed Amine LEGHERABA',
		'cv.download': 'Télécharger le PDF',
		'blog.title': 'Blog | Mohamed Amine LEGHERABA',
		'blog.description': 'Articles et notes de Mohamed Amine LEGHERABA.',
		'post.updated': 'Mis à jour le',
		'blog.heading': 'Articles',
		'theme.toggle': 'Changer de thème',
		'a11y.skip': 'Aller au contenu',
		'nav.toggle': 'Ouvrir le menu',
		'footer.top': 'Retour en haut',
	},
	en: {
		'nav.home': 'Home',
		'nav.blog': 'Blog',
		'nav.cv': 'CV',
		'nav.about': 'About',
		'footer.rights': 'All rights reserved.',
		'lang.switch': 'Français',
		'lang.switchLabel': 'Read this site in French',
		'home.intro':
			'Welcome to the website of Mohamed Amine LEGHERABA, PhD engineer in computer science.',
		'home.description':
			'The website of Mohamed Amine LEGHERABA, PhD engineer in computer science.',
		'about.title': 'About | Mohamed Amine LEGHERABA',
		'about.description':
			'Mohamed Amine LEGHERABA, PhD engineer in computer science: research, career and contact.',
		'cv.title': 'CV | Mohamed Amine LEGHERABA',
		'cv.description': 'Curriculum Vitae of Mohamed Amine LEGHERABA',
		'cv.download': 'Download PDF',
		'blog.title': 'Blog | Mohamed Amine LEGHERABA',
		'blog.description': 'Posts and notes by Mohamed Amine LEGHERABA.',
		'post.updated': 'Last updated on',
		'blog.heading': 'Posts',
		'theme.toggle': 'Toggle theme',
		'a11y.skip': 'Skip to content',
		'nav.toggle': 'Open main menu',
		'footer.top': 'Back to top',
	},
} satisfies Record<Lang, Record<string, string>>;

export type UIKey = keyof (typeof ui)['fr'];

export function getLangFromUrl(url: URL): Lang {
	const [, segment] = url.pathname.split('/');
	if (segment === 'en' || segment === 'fr') return segment;
	return defaultLang;
}

export function useTranslations(lang: Lang) {
	return (key: UIKey) => ui[lang][key] ?? ui[defaultLang][key];
}

export function localizePath(path: string, lang: Lang): string {
	const clean = path.startsWith('/') ? path : `/${path}`;
	return lang === defaultLang ? clean : `/${lang}${clean}`;
}

export function stripLocale(pathname: string): string {
	const segments = pathname.split('/').filter(Boolean);
	if (segments[0] === 'en' || segments[0] === 'fr') segments.shift();
	return segments.length ? `/${segments.join('/')}/` : '/';
}

export function switchLocalePath(pathname: string, lang: Lang): string {
	return localizePath(stripLocale(pathname), lang);
}

export function otherLang(lang: Lang): Lang {
	return lang === 'fr' ? 'en' : 'fr';
}
