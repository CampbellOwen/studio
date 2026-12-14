export type BaseProperty = {
	label: string;
};
export type StringProperty = BaseProperty & {
	type: 'string';
	value: string;
};
export type NumberEntryProperty = BaseProperty & {
	type: 'numberentry';
	value: number;
};
export type NumberSliderProperty = BaseProperty & {
	type: 'numberslider';
	value: number;
	min: number;
	max: number;
	step?: number;
};
export type ButtonProperty = BaseProperty & {
	type: 'button';
	onClick: () => void;
};

export type PanelProperty =
	StringProperty | NumberEntryProperty | NumberSliderProperty | ButtonProperty;
export type PanelProps = {
	title: string;
	date?: string;
	description?: string;
	properties?: PanelProperty[];
};
