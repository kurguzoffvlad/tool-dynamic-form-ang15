import { Component } from '@angular/core';

import { DynamicFieldClass } from '../../../interfaces/dynamicField.class';

@Component({
	selector: 'dynamic-form-textarea-field-ngz',
	templateUrl: './dynamic-textarea-field-ngz.component.html',
	inputs: ['field', 'form', 'state']
})
export class DynamicTextareaFieldNgzComponent extends DynamicFieldClass {
}
