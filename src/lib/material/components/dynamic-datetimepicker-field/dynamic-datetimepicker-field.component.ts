import { Component, OnInit } from '@angular/core';
import { DynamicFieldClass } from '../../../interfaces/dynamicField.class';

@Component({
	selector: 'dynamic-form-mat-datetimepicker-field',
	templateUrl: './dynamic-datetimepicker-field.component.html',
	styleUrls: ['./dynamic-datetimepicker-field.component.scss'],
	inputs: ['field', 'form', 'state']
})
export class DynamicDatetimepickerFieldComponent extends DynamicFieldClass implements OnInit {
	public timeOptions: string[] = [];
	public time = '00:00';

	ngOnInit(): void {
		for (let h = 0; h < 24; h++) {
			for (let m = 0; m < 60; m += 30) {
				this.timeOptions.push(`${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`);
			}
		}

		const initial: Date | null = this.field.control?.value;
		if (initial instanceof Date) {
			this.time = `${initial.getHours().toString().padStart(2, '0')}:${initial.getMinutes().toString().padStart(2, '0')}`;
		}
	}

	public onTimeChange(time: string): void {
		this.time = time;
		this.syncValue();
	}

	public syncValue(): void {
		if (!this.field?.control) return;

		const current: Date | null = this.field.control.value;
		const [h, m] = this.time.split(':').map(Number);
		const base = current instanceof Date ? new Date(current) : new Date();
		base.setHours(h, m, 0, 0);
		this.field.control.setValue(base);
	}
}
