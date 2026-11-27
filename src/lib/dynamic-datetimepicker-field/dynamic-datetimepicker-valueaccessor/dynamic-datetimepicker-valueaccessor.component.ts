import { Component, forwardRef, OnInit } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

import { DynamicFieldClass } from '../../interfaces/dynamicField.class'
import moment from 'moment';

enum PICKER_ACTIONS {
	DATE_UPDATE,
	HOUR_UPDATE,
	MINUTES_UPDATE
}

@Component({
	selector: 'tool-df-datetimepicker-valueaccessor',
	templateUrl: './dynamic-datetimepicker-valueaccessor.component.html',
	styleUrls: [ './dynamic-datetimepicker-valueaccessor.component.scss' ],
	inputs: ['field', 'form', 'state'],
	providers: [
		{
			provide: NG_VALUE_ACCESSOR,
			useExisting: forwardRef(() => DynamicDatetimepickerValueAccessorComponent),
			multi: true
		}
	]
})
export class DynamicDatetimepickerValueAccessorComponent extends DynamicFieldClass implements OnInit, ControlValueAccessor {

	// 1. Убираем ошибку TS2564 (или можно поставить !)
	onChange: (value: any) => void = () => {};
	onTouched: () => void = () => {};

	ACTIONS = PICKER_ACTIONS;

	// 2. Убираем ошибку TS2345 (типизируем массивы)
	hours: number[] = [];
	minutes: number[] = [];

	// 3. Убираем ошибку TS7008 (типизируем переменные)
	selectedDate: moment.Moment | null = null;
	selectedHour: number | null = null;
	selectedMinutes: number | null = null;

	// 4. Убираем ошибку TS7006 (типизируем параметры value)
	writeValue(value: any): void {
		this.selectedDate = moment(value).second(0).millisecond(0);
		this.selectedHour = moment(value).hour();
		this.selectedMinutes = moment(value).minute();
	}

	// 5. Убираем ошибку TS7006 (типизируем fn)
	registerOnChange(fn: any): void {
		this.onChange = fn;
	}

	registerOnTouched(fn: any): void {
		this.onTouched = fn;
	}

	// 6. Убираем ошибку TS7006 (типизируем action)
	onValuChange(action: PICKER_ACTIONS): void {
		if (!this.selectedDate) return; // Защита от null

		switch (action) {
			case PICKER_ACTIONS.DATE_UPDATE:
				this.selectedDate
					.hour(this.selectedHour as number)
					.minute(this.selectedMinutes as number)
					.second(moment().second());
				break;
			case PICKER_ACTIONS.HOUR_UPDATE:
				this.selectedDate
					.hour(this.selectedHour as number);
				break;
			case PICKER_ACTIONS.MINUTES_UPDATE:
				this.selectedDate
					.minute(this.selectedMinutes as number);
				break;
		}
		this.onChange(this.selectedDate.format('YYYY-MM-DDTHH:mm:ss'));
	}

	constructor() {
		super();
	}

	ngOnInit(): void {
		for (let i = 0; i < 60; i++) {
			if (i < 24) {
				this.hours.push(i);
			}
			this.minutes.push(i);
		}
	}
}
