import { Component } from '@angular/core';

import { DynamicFieldClass } from '../../../interfaces/dynamicField.class';

@Component({
	selector: 'dynamic-form-number-field-prime',
	templateUrl: './dynamic-number-field-prime.component.html',
	inputs: ['field', 'form', 'state']
})
export class DynamicNumberFieldPrimeComponent extends DynamicFieldClass {
}
