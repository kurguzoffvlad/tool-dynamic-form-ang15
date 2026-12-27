import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormControl } from '@angular/forms';
import { Subject, takeUntil } from 'rxjs';
import { DynamicFieldClass } from '../../../interfaces/dynamicField.class';

@Component({
	selector: 'dynamic-form-mat-datetimepicker-field',
	templateUrl: './dynamic-datetimepicker-field.component.html',
	styleUrls: ['./dynamic-datetimepicker-field.component.scss'],
	inputs: ['field', 'form', 'state']
})
export class DynamicDatetimepickerFieldComponent extends DynamicFieldClass implements OnInit, OnDestroy {
	public dateCtrl = new FormControl<Date | null>(null);
	public timeCtrl = new FormControl<string>('00:00');
	public timeOptions: string[] = [];

	private destroy$ = new Subject<void>();

	ngOnInit(): void {
		this.timeOptions = this.buildTimeOptions();

		const initial = this.field.control?.value;
		if (initial instanceof Date) {
			this.dateCtrl.setValue(new Date(initial), { emitEvent: false });
			this.timeCtrl.setValue(this.formatTime(initial), { emitEvent: false });
		}

		this.dateCtrl.valueChanges
			.pipe(takeUntil(this.destroy$))
			.subscribe(() => this.syncValue());

		this.timeCtrl.valueChanges
			.pipe(takeUntil(this.destroy$))
			.subscribe(() => this.syncValue());

		this.field.control?.valueChanges
			.pipe(takeUntil(this.destroy$))
			.subscribe((v: Date | null) => {
				if (!(v instanceof Date)) return;
				const current = this.toDate(this.dateCtrl.value, this.timeCtrl.value);
				if (current && current.getTime() === v.getTime()) return;
				this.dateCtrl.setValue(new Date(v), { emitEvent: false });
				this.timeCtrl.setValue(this.formatTime(v), { emitEvent: false });
			});
	}

	ngOnDestroy(): void {
		this.destroy$.next();
		this.destroy$.complete();
	}

	private syncValue(): void {
		const result = this.toDate(this.dateCtrl.value, this.timeCtrl.value);
		if (result) this.field.control.setValue(result);
	}

	private toDate(date: Date | null, time: string | null): Date | null {
		if (!date) return null;
		const [h, m] = (time ?? '00:00').split(':').map(Number);
		const d = new Date(date);
		d.setHours(h, m, 0, 0);
		return d;
	}

	private formatTime(d: Date): string {
		return `${d.getHours().toString().padStart(2, '0')}:${d.getMinutes().toString().padStart(2, '0')}`;
	}

	private buildTimeOptions(): string[] {
		const out: string[] = [];
		for (let h = 0; h < 24; h++) {
			for (let m = 0; m < 60; m += 30) {
				out.push(`${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`);
			}
		}
		return out;
	}
}
