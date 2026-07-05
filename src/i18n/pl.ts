import type { Content } from './types';

export const pl: Content = {
	meta: {
		title: 'Tomasz Fela — Aspirujący Full-Stack Developer & Game Programmer',
		description:
			'Portfolio Tomasza Feli — programisty rozpoczynającego karierę w .NET, Angular i Unity.',
	},
	nav: {
		about: 'O mnie',
		skills: 'Umiejętności',
		projects: 'Projekty',
		contact: 'Kontakt',
		openMenu: 'Otwórz menu',
		closeMenu: 'Zamknij menu',
	},
	hero: {
		greeting: 'Cześć, jestem',
		name: 'Tomasz Fela',
		role: 'Aspirujący Full-Stack Developer & Game Programmer',
		tagline:
			'Uczę się budować aplikacje webowe w ASP.NET Core i Angularze oraz tworzyć gry w Unity — szukam pierwszej pracy jako programista.',
		ctaProjects: 'Zobacz projekty',
		ctaContact: 'Skontaktuj się',
	},
	about: {
		title: 'O mnie',
		paragraphs: [
			'Stawiam pierwsze kroki w branży IT, rozwijając się w kierunku full-stack developera. Poznaję ASP.NET Core, Entity Framework Core oraz Angular, budując własne projekty, żeby utrwalać wiedzę w praktyce.',
			'Równolegle uczę się tworzyć gry w Unity, wykorzystując C# zarówno w backendzie, jak i w silniku gry — to połączenie, które najbardziej mnie kręci.',
			'Szukam pierwszej pracy jako programista, w której będę mógł rozwijać się dalej i uczyć od doświadczonego zespołu.',
		],
		highlights: [
			{ label: 'Poziom doświadczenia', value: 'Entry-level' },
			{ label: 'Projekty w portfolio', value: '3' },
			{ label: 'Ulubiony stack', value: '.NET + Angular + Unity' },
		],
	},
	skills: {
		title: 'Umiejętności',
		categories: [
			{
				name: 'Backend',
				items: ['C#', 'ASP.NET Core', 'Web API', 'Entity Framework Core', 'SQL Server'],
			},
			{ name: 'Frontend', items: ['Angular', 'TypeScript', 'RxJS', 'HTML/CSS'] },
			{ name: 'Game Dev', items: ['Unity', 'C# (gameplay)', 'Level design'] },
			{ name: 'Narzędzia', items: ['Git', 'Docker', 'CI/CD', 'xUnit / NUnit'] },
		],
	},
	projects: {
		title: 'Projekty',
		exampleNote: 'Poniższe karty to przykłady układu — zastąpię je własnymi projektami.',
		exampleBadge: 'Przykład',
		filters: { all: 'Wszystkie', web: 'Web', games: 'Gry' },
		viewRepo: 'Repozytorium',
		viewDemo: 'Demo',
	},
	contact: {
		title: 'Kontakt',
		description: 'Masz pytanie albo chcesz porozmawiać o współpracy? Napisz do mnie.',
		emailLabel: 'Napisz e-mail',
	},
	footer: {
		rights: 'Wszystkie prawa zastrzeżone.',
	},
};
