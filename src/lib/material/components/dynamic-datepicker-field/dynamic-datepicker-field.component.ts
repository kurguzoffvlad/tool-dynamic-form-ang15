import { Component } from '@angular/core';
import { DynamicFieldClass } from '../../../interfaces/dynamicField.class';

@Component({
	selector: 'dynamic-form-mat-datepicker-field',
	templateUrl: './dynamic-datepicker-field.component.html',
	styleUrls: [ './dynamic-datepicker-field.component.scss' ],
	inputs: ['field', 'form', 'state']
})
export class DynamicDatepickerFieldComponent extends DynamicFieldClass {
	constructor() { super(); }
}
