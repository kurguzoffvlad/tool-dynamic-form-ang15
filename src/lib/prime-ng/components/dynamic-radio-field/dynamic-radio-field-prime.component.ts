import { Component } from '@angular/core';

import { DynamicFieldClass } from '../../../interfaces/dynamicField.class';

@Component({
	selector: 'dynamic-form-radio-field-prime',
	templateUrl: './dynamic-radio-field-prime.component.html',
	styleUrls: ['./dynamic-radio-field-prime.component.scss'],
	inputs: ['field', 'form', 'state']
})
export class DynamicRadioFieldPrimeComponent extends DynamicFieldClass {
}
