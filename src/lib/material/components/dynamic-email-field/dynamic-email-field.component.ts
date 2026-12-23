import { Component } from '@angular/core';
import { DynamicFieldClass } from '../../../interfaces/dynamicField.class';

@Component({
	selector: 'dynamic-form-mat-email-field',
	templateUrl: './dynamic-email-field.component.html',
	styleUrls: ['./dynamic-email-field.component.scss'],
	inputs: ['field', 'form', 'state']
})
export class DynamicEmailFieldComponent extends DynamicFieldClass {

	constructor() { super(); }

}
