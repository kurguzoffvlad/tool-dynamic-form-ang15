import { Component } from '@angular/core';

import { DynamicFieldClass } from '../../../interfaces/dynamicField.class';

@Component({
  selector: 'dynamic-form-select-field-prime',
  templateUrl: './dynamic-select-field-prime.component.html',
  styleUrls: ['./dynamic-select-field-prime.component.scss'],
	inputs: ['field', 'form', 'state']
})
export class DynamicSelectFieldPrimeComponent extends DynamicFieldClass {
}
