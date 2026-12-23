import { Component, Input } from '@angular/core';
import { FormGroup } from '@angular/forms';

import type { IFieldModel } from "../interfaces/fieldModel.interface";
import type { FormState } from "../interfaces/formState.interface";

@Component({
	selector: 'dynamic-form-ngz',
	templateUrl: './tool-dynamic-form-ngz.component.html',
	styleUrls: ['./tool-dynamic-form-ngz.component.scss'],
})
export class ToolDynamicFormNgzComponent {
	@Input() fields: Array<IFieldModel> = [];
	@Input() form!: FormGroup;
	@Input() state: FormState = { submitted: false };
}
