import { Component, ElementRef, ViewChild } from '@angular/core';
import { DynamicFieldClass } from '../../../interfaces/dynamicField.class';

@Component({
	selector: 'dynamic-form-mat-textarea-field',
	templateUrl: './dynamic-textarea-field.component.html',
	styleUrls: ['./dynamic-textarea-field.component.scss'],
	inputs: ['field', 'form', 'state']
})
export class DynamicTextareaFieldComponent extends DynamicFieldClass {

	@ViewChild('textArea')
	textArea!: ElementRef<HTMLTextAreaElement>;

	constructor() {  super(); }
}
