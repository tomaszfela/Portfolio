import type { Content } from './types';

export const en: Content = {
	meta: {
		title: 'Tomasz Fela — Aspiring Full-Stack Developer & Game Programmer',
		description: 'Portfolio of Tomasz Fela — a developer starting out in .NET, Angular and Unity.',
	},
	nav: {
		about: 'About',
		skills: 'Skills',
		projects: 'Projects',
		contact: 'Contact',
		openMenu: 'Open menu',
		closeMenu: 'Close menu',
	},
	hero: {
		greeting: "Hi, I'm",
		name: 'Tomasz Fela',
		role: 'Aspiring Full-Stack Developer & Game Programmer',
		tagline:
			"I'm learning to build web applications with ASP.NET Core and Angular, and to make games in Unity — looking for my first developer role.",
		ctaProjects: 'View projects',
		ctaContact: 'Get in touch',
	},
	about: {
		title: 'About me',
		paragraphs: [
			"I'm just starting out in the software industry, working toward becoming a full-stack developer. I'm learning ASP.NET Core, Entity Framework Core and Angular by building my own projects to turn theory into practice.",
			"Alongside that, I'm learning game development in Unity, using C# on both the backend and the game engine side — that combination is what excites me most.",
			"I'm looking for my first developer role, where I can keep growing and learn from an experienced team.",
		],
		highlights: [
			{ label: 'Experience level', value: 'Entry-level' },
			{ label: 'Portfolio projects', value: '3' },
			{ label: 'Favorite stack', value: '.NET + Angular + Unity' },
		],
	},
	skills: {
		title: 'Skills',
		categories: [
			{
				name: 'Backend',
				items: ['C#', 'ASP.NET Core', 'Web API', 'Entity Framework Core', 'SQL Server'],
			},
			{ name: 'Frontend', items: ['Angular', 'TypeScript', 'RxJS', 'HTML/CSS'] },
			{ name: 'Game Dev', items: ['Unity', 'C# (gameplay)', 'Level design'] },
			{ name: 'Tools', items: ['Git', 'Docker', 'CI/CD', 'xUnit / NUnit'] },
		],
	},
	projects: {
		title: 'Projects',
		exampleNote: 'The cards below are layout examples — I will replace them with my own projects.',
		exampleBadge: 'Example',
		filters: { all: 'All', web: 'Web', games: 'Games' },
		viewRepo: 'Repository',
		viewDemo: 'Demo',
	},
	contact: {
		title: 'Contact',
		description: 'Have a question or want to talk about working together? Reach out.',
		emailLabel: 'Send an email',
	},
	footer: {
		rights: 'All rights reserved.',
	},
};
