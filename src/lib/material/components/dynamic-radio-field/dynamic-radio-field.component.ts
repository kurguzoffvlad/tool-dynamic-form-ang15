import { Component } from '@angular/core';
import { DynamicFieldClass } from '../../../interfaces/dynamicField.class';

@Component({
	selector: 'dynamic-form-mat-radio-field',
	templateUrl: './dynamic-radio-field.component.html',
	styleUrls: ['./dynamic-radio-field.component.scss'],
	inputs: ['field', 'form', 'state']
})
export class DynamicRadioFieldComponent extends DynamicFieldClass {

	constructor() { super(); }

}
