import { Component } from '@angular/core';

import { DynamicFieldClass } from '../../../interfaces/dynamicField.class';

@Component({
	selector: 'dynamic-form-password-field-ngz',
	templateUrl: './dynamic-password-field-ngz.component.html',
	styleUrls: [ './dynamic-password-field-ngz.component.scss' ],
	inputs: ['field', 'form', 'state']
})

export class DynamicPasswordFieldNgzComponent extends DynamicFieldClass {
	public type: string = 'password';

	showPsw(flag: boolean) {
		this.type = flag ? 'text' : 'password';
		this.field.canShowPassword = flag;
	}
}
