import { FormControl } from '@angular/forms';
import { FloatLabelType } from '@angular/material/form-field';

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
	fields?: any;
	changeValid?: any;
	show?: boolean;
	selectable?: {
		isFieldSelected?: boolean;
		onFieldSelectChange?(value: any): void;
	};
}
