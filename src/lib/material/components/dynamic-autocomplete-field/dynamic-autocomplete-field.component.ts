import { Component, OnDestroy, OnInit } from '@angular/core';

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
		if (val && val.length > 2) {
			return this.field.options?.filter(option =>
				option.name.toLowerCase().indexOf(val.toLowerCase()) !== -1) || [];
		}
		return [];
	}

	onFocus(): void {
		this.focus$.next(this.field.control.value);
	}

	ngOnDestroy(): void {
		this.focus$.complete();
	}
}
