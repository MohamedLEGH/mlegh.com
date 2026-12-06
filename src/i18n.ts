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
		'nav.publications': 'Publications',
		'nav.cv': 'CV',
		'nav.about': 'À propos',
		'nav.site': 'Setup',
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
		'cv.sourceCode': 'Code source du CV',
		'blog.title': 'Blog | Mohamed Amine LEGHERABA',
		'blog.description': 'Articles et notes de Mohamed Amine LEGHERABA.',
		'site.title': 'Setup | Mohamed Amine LEGHERABA',
		'site.description':
			'Comment ce site est fait : Astro, Typst, Guix, Caddy, et le code source.',
		'publications.title': 'Publications | Mohamed Amine LEGHERABA',
		'publications.description':
			'Articles scientifiques et thèse de Mohamed Amine LEGHERABA.',
		'publications.heading': 'Publications',
		'publications.arxiv': 'arXiv',
		'publications.official': 'Publication officielle',
		'publications.hal': 'HAL',
		'publications.proceedingsPending': 'Actes à paraître',
		'publications.thesis': 'Thèse de doctorat',
		'publications.thesisInfo':
			'Sorbonne Université / LIP6 — soutenue le 7 septembre 2026',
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
		'nav.publications': 'Publications',
		'nav.cv': 'CV',
		'nav.about': 'About',
		'nav.site': 'Setup',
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
		'cv.sourceCode': 'CV source code',
		'blog.title': 'Blog | Mohamed Amine LEGHERABA',
		'blog.description': 'Posts and notes by Mohamed Amine LEGHERABA.',
		'site.title': 'Setup | Mohamed Amine LEGHERABA',
		'site.description':
			'How this site is built: Astro, Typst, Guix, Caddy, and the source code.',
		'publications.title': 'Publications | Mohamed Amine LEGHERABA',
		'publications.description':
			'Scientific papers and PhD thesis by Mohamed Amine LEGHERABA.',
		'publications.heading': 'Publications',
		'publications.arxiv': 'arXiv',
		'publications.official': 'Publisher version',
		'publications.hal': 'HAL',
		'publications.proceedingsPending': 'Proceedings forthcoming',
		'publications.thesis': 'PhD thesis',
		'publications.thesisInfo':
			'Sorbonne Université / LIP6 — defended on 7 September 2026',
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
