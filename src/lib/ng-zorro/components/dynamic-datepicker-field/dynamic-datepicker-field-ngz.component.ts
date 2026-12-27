import { Component } from '@angular/core';
import { Validators } from '@angular/forms';

import { DynamicFieldClass } from '../../../interfaces/dynamicField.class';

@Component({
	selector: 'dynamic-form-datepicker-field-ngz',
	templateUrl: './dynamic-datepicker-field-ngz.component.html',
	styleUrls: [ './dynamic-datepicker-field-ngz.component.scss' ],
	inputs: ['field', 'form', 'state']
})
export class DynamicDatepickerFieldNgzComponent extends DynamicFieldClass {
	public Validators = Validators;
}
