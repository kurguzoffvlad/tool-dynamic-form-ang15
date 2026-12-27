import { Component } from '@angular/core';

import { DynamicFieldClass } from '../../../interfaces/dynamicField.class';

@Component({
	selector: 'dynamic-form-checkbox-field-prime',
	templateUrl: './dynamic-checkbox-field-prime.component.html',
	styleUrls: [ './dynamic-checkbox-field-prime.component.scss' ],
	inputs: ['field', 'form', 'state']
})
export class DynamicCheckboxFieldPrimeComponent extends DynamicFieldClass {
}
