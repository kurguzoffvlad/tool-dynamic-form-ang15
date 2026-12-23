import { Component, Input, ContentChild, TemplateRef } from '@angular/core';
import { FormGroup } from '@angular/forms';

import type { IGroupFieldModel } from "../../interfaces/groupFieldModel.interface";
import type { FormState } from "../../interfaces/formState.interface";

@Component({
	selector: 'dynamic-form-group-all',
	templateUrl: './dynamic-group.component.html',
	styleUrls: ['./dynamic-group.component.scss']
})
export class DynamicGroupAllComponent {
	@Input() group!: IGroupFieldModel;
	@Input() form!: FormGroup;
	@Input() state: FormState = { submitted: false };

	// Получаем шаблон для рендера полей
	@ContentChild('renderFields', { static: true }) renderFields!: TemplateRef<any>;

	public changeFlag(flag: boolean): void {
		if (!this.group.selectable) return;
		this.group.selectable.isFieldSelected = flag;
		if (this.group.selectable.onFieldSelectChange) {
			this.group.selectable.onFieldSelectChange(flag);
		}
	}

	public onGroupSelectChange(value: any): void {
		this.group.selectable?.onFieldSelectChange?.(value);
	}

	public isSelected(): boolean {
		return this.group.selectable?.isFieldSelected ?? false;
	}
}
