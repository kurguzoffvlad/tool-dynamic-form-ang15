import { Component } from '@angular/core';
import { Validators } from '@angular/forms';

import { DynamicFieldClass } from '../../../interfaces/dynamicField.class';

@Component({
	selector: 'dynamic-form-number-field-ngz',
	templateUrl: './dynamic-number-field-ngz.component.html',
	inputs: ['field', 'form', 'state']
})
export class DynamicNumberFieldNgzComponent extends DynamicFieldClass {
	public Validators = Validators;
	public readonly POSITIVE_INFINITY = Number.POSITIVE_INFINITY;
	public readonly NEGATIVE_INFINITY = Number.NEGATIVE_INFINITY;
}
