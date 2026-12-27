import { Component } from '@angular/core';

import { DynamicFieldClass } from '../../../interfaces/dynamicField.class';

@Component({
	selector: 'dynamic-form-email-field-ngz',
	templateUrl: './dynamic-email-field.component.html',
	inputs: ['field', 'form', 'state']
})
export class DynamicEmailFieldNgzComponent extends DynamicFieldClass {
}
