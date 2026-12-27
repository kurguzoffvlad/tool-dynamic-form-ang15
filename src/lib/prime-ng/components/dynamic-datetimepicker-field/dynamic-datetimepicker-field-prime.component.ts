import { Component } from '@angular/core';

import { DynamicFieldClass } from '../../../interfaces/dynamicField.class';

@Component({
	selector: 'dynamic-form-datetimepicker-field-prime',
	templateUrl: './dynamic-datetimepicker-field-prime.component.html',
	styleUrls: ['./dynamic-datetimepicker-field-prime.component.scss'],
	inputs: ['field', 'form', 'state']
})
export class DynamicDatetimepickerFieldPrimeComponent extends DynamicFieldClass {
}
