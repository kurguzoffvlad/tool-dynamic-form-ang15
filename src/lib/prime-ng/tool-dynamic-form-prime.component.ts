import { Component, Input } from '@angular/core';
import { FormGroup } from '@angular/forms';

import type { IFieldModel } from "../interfaces/fieldModel.interface";
import type { FormState } from "../interfaces/formState.interface";

@Component({
	selector: 'dynamic-form-prime',
	templateUrl: './tool-dynamic-form-prime.component.html',
	styleUrls: ['./tool-dynamic-form-prime.component.scss'],
})
export class ToolDynamicFormPrimeComponent {
	@Input() fields: Array<IFieldModel> = [];
	@Input() form!: FormGroup;
	@Input() state: FormState = { submitted: false };
}
