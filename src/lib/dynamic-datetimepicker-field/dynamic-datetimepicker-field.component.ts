import { Component } from '@angular/core';
import { DynamicFieldClass } from '../interfaces/dynamicField.class';

export {
	DynamicDatetimepickerValueAccessorComponent
} from './dynamic-datetimepicker-valueaccessor/dynamic-datetimepicker-valueaccessor.component';

@Component({
	selector: 'tool-df-datetimepicker-field',
	templateUrl: './dynamic-datetimepicker-field.component.html',
	styleUrls: [ './dynamic-datetimepicker-field.component.scss' ],
	inputs: ['field', 'form', 'state']
})
export class DynamicDatetimepickerFieldComponent extends DynamicFieldClass {

	constructor() { super(); }
}
