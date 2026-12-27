import { Component } from '@angular/core';
import { Validators } from '@angular/forms';

import { DynamicFieldClass } from '../../../interfaces/dynamicField.class';

@Component({
	selector: 'dynamic-form-radio-field-ngz',
	templateUrl: './dynamic-radio-field-ngz.component.html',
	styleUrls: ['./dynamic-radio-field-ngz.component.scss'],
	inputs: ['field', 'form', 'state']
})
export class DynamicRadioFieldNgzComponent extends DynamicFieldClass {
	public Validators = Validators;
}
