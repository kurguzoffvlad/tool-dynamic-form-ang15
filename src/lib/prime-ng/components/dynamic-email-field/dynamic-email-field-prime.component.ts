import { Component } from '@angular/core';

import { DynamicFieldClass } from '../../../interfaces/dynamicField.class';

@Component({
	selector: 'dynamic-form-email-field-prime',
	templateUrl: './dynamic-email-field-prime.component.html',
	styleUrls: ['./dynamic-email-field-prime.component.scss'],
	inputs: ['field', 'form', 'state']
})
export class DynamicEmailFieldPrimeComponent extends DynamicFieldClass {
}
