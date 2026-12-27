import { Component } from '@angular/core';

import { DynamicFieldClass } from '../../../interfaces/dynamicField.class';

@Component({
	selector: 'dynamic-form-input-field-prime',
	templateUrl: './dynamic-input-field-prime.component.html',
	inputs: ['field', 'form', 'state']
})
export class DynamicInputFieldPrimeComponent extends DynamicFieldClass {
}
