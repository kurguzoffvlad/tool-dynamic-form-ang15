import { Component, OnInit } from '@angular/core';
import { DynamicFieldClass } from '../interfaces/dynamicField.class';

@Component({
	selector: 'dynamic-form-mat-datetimepicker-field',
	templateUrl: './dynamic-datetimepicker-field.component.html',
	styleUrls: [ './dynamic-datetimepicker-field.component.scss' ],
	inputs: ['field', 'form', 'state']
})
export class DynamicDatetimepickerFieldComponent extends DynamicFieldClass implements OnInit {
	timeOptions: string[] = [];

	ngOnInit() {
		for (let h = 0; h < 24; h++) {
			for (let m = 0; m < 60; m += 30) {
				this.timeOptions.push(`${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`);
			}
		}
	}
}
