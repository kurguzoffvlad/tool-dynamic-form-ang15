import { Component } from '@angular/core';
import { DynamicFieldClass } from '../../../interfaces/dynamicField.class';

@Component({
	selector: 'dynamic-form-mat-password-field',
	templateUrl: './dynamic-password-field.component.html',
	styleUrls: [ './dynamic-password-field.component.scss' ],
	inputs: ['field', 'form', 'state']
})

export class DynamicPasswordFieldComponent extends DynamicFieldClass {
	public type = 'password';

	constructor() { super(); }

	showPsw(flag: boolean) {
		this.type = flag ? 'text' : 'password';
	}
}
