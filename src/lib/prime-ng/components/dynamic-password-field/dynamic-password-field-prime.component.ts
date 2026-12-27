import { Component } from '@angular/core';

import { DynamicFieldClass } from '../../../interfaces/dynamicField.class';

@Component({
	selector: 'dynamic-form-password-field-prime',
	templateUrl: './dynamic-password-field-prime.component.html',
	styleUrls: [ './dynamic-password-field-prime.component.scss' ],
	inputs: ['field', 'form', 'state']
})
export class DynamicPasswordFieldPrimeComponent extends DynamicFieldClass {
	public type: string = 'password';

	showPsw(flag: boolean): void {
		this.type = flag ? 'text' : 'password';
		this.field.canShowPassword = flag;
	}
}
