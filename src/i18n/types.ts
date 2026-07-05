export interface SkillCategory {
	name: string;
	items: string[];
}

export interface Content {
	meta: {
		title: string;
		description: string;
	};
	nav: {
		about: string;
		skills: string;
		projects: string;
		contact: string;
		openMenu: string;
		closeMenu: string;
	};
	hero: {
		greeting: string;
		name: string;
		role: string;
		tagline: string;
		ctaProjects: string;
		ctaContact: string;
	};
	about: {
		title: string;
		paragraphs: string[];
		highlights: { label: string; value: string }[];
	};
	skills: {
		title: string;
		categories: SkillCategory[];
	};
	projects: {
		title: string;
		exampleNote: string;
		exampleBadge: string;
		filters: { all: string; web: string; games: string };
		viewRepo: string;
		viewDemo: string;
	};
	contact: {
		title: string;
		description: string;
		emailLabel: string;
	};
	footer: {
		rights: string;
	};
}
