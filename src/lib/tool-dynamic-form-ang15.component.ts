import { Component, Input, ViewEncapsulation } from '@angular/core';
import { FormGroup } from '@angular/forms';

import type { IFieldModel } from "./interfaces/fieldModel.interface";
import type { FormState } from "./interfaces/formState.interface";

@Component({
	selector: 'tool-df',
	templateUrl: './tool-dynamic-form-ang15.component.html',
	styleUrls: ['./tool-dynamic-form-ang15.component.scss'],
})
export class ToolDynamicFormAng15Component {
	@Input() fields: Array<IFieldModel> = [];
	@Input() form!: FormGroup;
	@Input() state: FormState = { submitted: false };
}
