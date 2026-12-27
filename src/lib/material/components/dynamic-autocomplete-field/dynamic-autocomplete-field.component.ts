import { Component, OnDestroy, OnInit } from '@angular/core';
import { MatAutocompleteTrigger } from '@angular/material/autocomplete';

import { Observable, Subject, merge } from 'rxjs';
import { startWith, map } from 'rxjs/operators';

import { DynamicFieldClass } from '../../../interfaces/dynamicField.class';

@Component({
	selector: 'dynamic-form-mat-autocomplete-field',
	templateUrl: './dynamic-autocomplete-field.component.html',
	styleUrls: [ './dynamic-autocomplete-field.component.scss' ],
	inputs: ['field', 'form', 'state']
})
export class DynamicAutocompleteFieldComponent extends DynamicFieldClass implements OnInit, OnDestroy {

	constructor() {
		super();
	}

	filteredOptions!: Observable<{ value: any; name: any }[]>;
	focus$ = new Subject<string | null>();

	ngOnInit(): void {
		this.filteredOptions = merge(this.field.control.valueChanges, this.focus$)
			.pipe(
				startWith(this.field.control.value),
				map((val: string | null) => this.filter(val))
			);
	}

	filter(val: string | null): { value: any; name: any }[] {
		const options = this.field.options ?? [];
		if (!val || val.length <= 2) {
			return options; // показываем все опции при пустом/коротком значении
		}
		const lower = val.toLowerCase();
		return options.filter(option =>
			option.name.toLowerCase().indexOf(lower) !== -1);
	}

	onFocus(trigger?: MatAutocompleteTrigger): void {
		this.focus$.next(this.field.control.value);
		trigger?.openPanel();
	}

	ngOnDestroy(): void {
		this.focus$.complete();
	}
}
