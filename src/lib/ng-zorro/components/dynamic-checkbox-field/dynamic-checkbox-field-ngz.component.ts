import { Component } from '@angular/core';
import { Validators } from '@angular/forms';

import { DynamicFieldClass } from '../../../interfaces/dynamicField.class';

@Component({
	selector: 'dynamic-form-checkbox-field-ngz',
	templateUrl: './dynamic-checkbox-field-ngz.component.html',
	styleUrls: [ './dynamic-checkbox-field-ngz.component.scss' ],
	inputs: ['field', 'form', 'state']
})
export class DynamicCheckboxFieldNgzComponent extends DynamicFieldClass {
	public Validators = Validators;
}
