import { Component } from '@angular/core';

import { DynamicFieldClass } from '../../../interfaces/dynamicField.class';

@Component({
	selector: 'dynamic-form-input-field-ngz',
	templateUrl: './dynamic-input-field-ngz.component.html',
	inputs: ['field', 'form', 'state']
})
export class DynamicInputFieldNgzComponent extends DynamicFieldClass {
}
