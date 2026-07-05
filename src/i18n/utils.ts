import { languages, defaultLang, type Lang } from './ui';
import { pl } from './pl';
import { en } from './en';
import type { Content } from './types';

const dictionaries: Record<Lang, Content> = { pl, en };

export function getLangFromUrl(url: URL): Lang {
	const [, maybeLang] = url.pathname.split('/');
	if (maybeLang in languages) return maybeLang as Lang;
	return defaultLang;
}

export function getContent(lang: Lang): Content {
	return dictionaries[lang];
}
