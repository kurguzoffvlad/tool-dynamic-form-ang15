import { Component, Input } from '@angular/core';
import { ValidationErrors } from '@angular/forms';
import { FieldTypes } from '../../consts/FieldTypes.enum';

@Component({
	selector: 'dynamic-form-error-all',
	templateUrl: './dynamic-error.component.html',
	styleUrls: ['./dynamic-error.component.scss']
})
export class DynamicErrorAllComponent {
	// [nzRequired]="field.control.hasValidator(Validators.required)" в HTML контрола - это Звездочка - обязательность
	public FieldTypes = FieldTypes;

	// Сохраняем ошибки в приватное поле
	private _errors: ValidationErrors | null = null;

	@Input()
	set errors(value: ValidationErrors | null) {
		this._errors = value;
	}

	// Геттер, который ВСЕГДА возвращает объект
	get safeErrors(): ValidationErrors {
		return this._errors || {};
	}

	@Input() fieldType: string | FieldTypes = '';
}
