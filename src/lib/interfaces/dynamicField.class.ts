import { IFieldModel } from './fieldModel.interface';
import { Directive, Input } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { FormState } from './formState.interface';

@Directive()
export abstract class DynamicFieldClass {
	@Input() form!: FormGroup;
	@Input() field!: IFieldModel;
	@Input() state!: FormState;

	public isInvalid(): boolean {
		const formControl = this.field.control;

		return (this.state.submitted || formControl.touched || formControl.dirty) && formControl.invalid;
		// return this.state.submitted && formControl.invalid && (formControl.dirty || formControl.touched);
	}

	public onSelectChange(value: any): void {
		this.field.selectable?.onFieldSelectChange?.(value);
	}
}
