export interface Project {
	slug: string;
	title: Record<'pl' | 'en', string>;
	description: Record<'pl' | 'en', string>;
	tags: string[];
	category: 'web' | 'game';
	repoUrl?: string;
	demoUrl?: string;
	isPlaceholder?: boolean;
}

export const projects: Project[] = [
	{
		slug: 'chat-app',
		title: {
			pl: 'Chat-App (praca inżynierska)',
			en: 'Chat-App (engineering thesis)',
		},
		description: {
			pl: 'Aplikacja czatu w czasie rzeczywistym stworzona jako praca inżynierska. Backend w ASP.NET Core z Entity Framework Core i SignalR do komunikacji na żywo, frontend w Angularze, konteneryzacja w Dockerze i wdrożenie na Azure.',
			en: 'A real-time chat application built as my engineering thesis. ASP.NET Core backend with Entity Framework Core and SignalR for live communication, an Angular frontend, containerized with Docker and deployed to Azure.',
		},
		tags: ['ASP.NET Core', 'EF Core', 'SignalR', 'Angular', 'Docker', 'Azure', 'C#'],
		category: 'web',
		repoUrl: 'https://github.com/F3LU5/Chat-App',
	},
	{
		slug: 'task-board',
		title: {
			pl: 'Tablica zadań (Angular)',
			en: 'Task Board (Angular)',
		},
		description: {
			pl: 'Przykład: aplikacja SPA do zarządzania zadaniami zespołu, zbudowana w Angularze z komunikacją do własnego backendu .NET.',
			en: 'Example: a team task management SPA built with Angular, talking to a custom .NET backend.',
		},
		tags: ['Angular', 'TypeScript', 'RxJS'],
		category: 'web',
		isPlaceholder: true,
	},
	{
		slug: 'pixel-platformer',
		title: {
			pl: 'Platformówka 2D',
			en: '2D Platformer',
		},
		description: {
			pl: 'Przykład: gra platformowa 2D stworzona w Unity, z systemem poziomów i mechaniką ruchu opartą na fizyce.',
			en: 'Example: a 2D platformer built in Unity, featuring level progression and physics-based movement.',
		},
		tags: ['Unity', 'C#'],
		category: 'game',
		isPlaceholder: true,
	},
];
