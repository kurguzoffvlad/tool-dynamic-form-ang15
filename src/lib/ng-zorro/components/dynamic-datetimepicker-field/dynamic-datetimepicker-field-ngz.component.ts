import { Component } from '@angular/core';
import { Validators } from '@angular/forms';

import { DynamicFieldClass } from '../../../interfaces/dynamicField.class';

@Component({
	selector: 'dynamic-form-datetimepicker-field-ngz',
	templateUrl: './dynamic-datetimepicker-field-ngz.component.html',
	styleUrls: ['./dynamic-datetimepicker-field-ngz.component.scss'],
	inputs: ['field', 'form', 'state']
})
export class DynamicDatetimepickerFieldNgzComponent extends DynamicFieldClass {
	public Validators = Validators;
}
