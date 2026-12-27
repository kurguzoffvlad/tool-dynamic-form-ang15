import { Component } from '@angular/core';

import { DynamicFieldClass } from '../../../interfaces/dynamicField.class';

@Component({
  selector: 'dynamic-form-label-prime',
  templateUrl: './dynamic-label-prime.component.html',
  styleUrls: ['./dynamic-label-prime.component.scss'],
	inputs: ['field', 'form', 'state']
})
export class DynamicLabelPrimeComponent extends DynamicFieldClass {
}
