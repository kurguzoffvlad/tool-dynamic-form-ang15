import { Component } from '@angular/core';

import { DynamicFieldClass } from '../../../interfaces/dynamicField.class';

@Component({
	selector: 'dynamic-form-datepicker-field-prime',
	templateUrl: './dynamic-datepicker-field-prime.component.html',
	styleUrls: [ './dynamic-datepicker-field-prime.component.scss' ],
	inputs: ['field', 'form', 'state']
})
export class DynamicDatepickerFieldPrimeComponent extends DynamicFieldClass {
}
