import { Component } from '@angular/core';
import { DynamicFieldClass } from '../../../interfaces/dynamicField.class';

@Component({
	selector: 'dynamic-form-mat-checkbox-field',
	templateUrl: './dynamic-checkbox-field.component.html',
	styleUrls: [ './dynamic-checkbox-field.component.scss' ],
	inputs: ['field', 'form', 'state']
})
export class DynamicCheckboxFieldComponent extends DynamicFieldClass {
	constructor() {
		super();
	}
}
