import { Component } from '@angular/core';
import { DynamicFieldClass } from '../../../interfaces/dynamicField.class';

@Component({
	selector: 'dynamic-form-mat-number-field',
	templateUrl: './dynamic-number-field.component.html',
	styleUrls: [ './dynamic-number-field.component.scss' ],
	inputs: [ 'field', 'form', 'state' ]
})
export class DynamicNumberFieldComponent extends DynamicFieldClass {

	constructor() {
		super();
	}
}
