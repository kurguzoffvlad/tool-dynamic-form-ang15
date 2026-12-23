import { Component } from '@angular/core';
import { DynamicFieldClass } from '../../../interfaces/dynamicField.class';

@Component({
	selector: 'dynamic-form-mat-input-field',
	templateUrl: './dynamic-input-field.component.html',
	styleUrls: [ './dynamic-input-field.component.scss' ],
	inputs: ['field', 'form', 'state']
})
export class DynamicInputFormComponent extends DynamicFieldClass {
	constructor() { super(); }
}
