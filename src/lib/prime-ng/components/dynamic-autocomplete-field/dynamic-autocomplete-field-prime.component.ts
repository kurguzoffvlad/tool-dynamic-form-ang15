import { Component, OnInit } from '@angular/core';

import { DynamicFieldClass } from '../../../interfaces/dynamicField.class';

@Component({
	selector: 'dynamic-form-autocomplete-field-prime',
	templateUrl: './dynamic-autocomplete-field-prime.component.html',
	styleUrls: [ './dynamic-autocomplete-field-prime.component.scss' ],
	inputs: ['field', 'form', 'state']
})
export class DynamicAutocompleteFieldPrimeComponent extends DynamicFieldClass implements OnInit {

	filteredOptions: Array<{ value: any; name: any }> = [];

	ngOnInit(): void {
		this.filteredOptions = this.field.options ?? [];
	}

	filter(event: { query: string }): void {
		const options = this.field.options ?? [];
		const query = event.query?.toLowerCase() ?? '';

		if (!query) {
			this.filteredOptions = options;
			return;
		}

		this.filteredOptions = options.filter(option =>
			option.name.toLowerCase().includes(query)
		);
	}

}
