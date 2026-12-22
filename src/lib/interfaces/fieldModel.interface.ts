import { FormControl } from '@angular/forms';
import { FloatLabelType } from '@angular/material/form-field';

export interface ISelectable {
	isFieldSelected?: boolean;
	onFieldSelectChange?(value: any): void;
}

export interface IFieldModel {
	controlType: string;
	fieldName?: string;
	name?: string;
	control: FormControl;
	label: string;
	required?: boolean;
	classList?: Array<string>;
	canShowPassword?: boolean;
	options?: Array<{ value: any; name: string }>;
	value?: any;
	maxLength?: number;
	max?: number;
	min?: number;
	placeholder?: string;
	floatLabel?: FloatLabelType;
	fields?: Array<IFieldModel>;
	changeValid?: any;
	show?: boolean;
	selectable?: ISelectable;
	onClick?: (event: MouseEvent) => void;
}
