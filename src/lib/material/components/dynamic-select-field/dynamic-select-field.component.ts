import { Component } from '@angular/core';
import { DynamicFieldClass } from '../../../interfaces/dynamicField.class';

@Component({
  selector: 'dynamic-form-mat-select-field',
  templateUrl: './dynamic-select-field.component.html',
  styleUrls: ['./dynamic-select-field.component.scss'],
	inputs: ['field', 'form', 'state']
})
export class DynamicSelectFieldComponent extends DynamicFieldClass {

	constructor() { super(); }

}
