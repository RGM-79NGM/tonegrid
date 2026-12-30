export type Tracker = {
	id: string;
	name?: string;
	metric?: string;
	average?: number;
	type?: number;
	selectedLayout?: string;
	colorTheme?: string;
	level1: number;
	level2: number;
	level3: number;
	level4: number;
	years: [
		{
			label: string;
			days?: object[];
		},
	];
};
