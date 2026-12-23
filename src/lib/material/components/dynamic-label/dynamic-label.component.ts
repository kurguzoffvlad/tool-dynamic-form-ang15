import { Component } from '@angular/core';
import { DynamicFieldClass } from '../../../interfaces/dynamicField.class';

@Component({
  selector: 'dynamic-form-mat-label',
  templateUrl: './dynamic-label.component.html',
  styleUrls: ['./dynamic-label.component.scss'],
	inputs: ['field', 'form', 'state']
})
export class DynamicLabelComponent extends DynamicFieldClass {

	constructor() { super();}

}
