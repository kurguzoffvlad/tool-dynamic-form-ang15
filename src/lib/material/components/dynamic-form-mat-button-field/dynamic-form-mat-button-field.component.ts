import { Component } from '@angular/core';
import { DynamicFieldClass } from "../../../interfaces/dynamicField.class";

@Component({
	selector: 'dynamic-form-mat-button-field',
	templateUrl: './dynamic-form-mat-button-field.component.html',
	styleUrls: [ './dynamic-form-mat-button-field.component.scss' ],
	inputs: [ 'field', 'form', 'state' ]
})
export class DynamicFormMatButtonFieldComponent  extends DynamicFieldClass {
	constructor() { super(); }

	onClick(event: MouseEvent): void {
		if (this.field.onClick) {
			this.field.onClick(event);
		}
	}
}
