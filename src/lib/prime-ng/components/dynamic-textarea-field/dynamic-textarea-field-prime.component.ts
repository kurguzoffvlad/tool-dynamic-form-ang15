import { Component } from '@angular/core';

import { DynamicFieldClass } from '../../../interfaces/dynamicField.class';

@Component({
	selector: 'dynamic-form-textarea-field-prime',
	templateUrl: './dynamic-textarea-field-prime.component.html',
	inputs: ['field', 'form', 'state']
})
export class DynamicTextareaFieldPrimeComponent extends DynamicFieldClass {
}
