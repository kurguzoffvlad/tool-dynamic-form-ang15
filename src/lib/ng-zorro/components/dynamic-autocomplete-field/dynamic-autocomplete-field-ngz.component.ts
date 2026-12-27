import { Component } from '@angular/core';
import { Validators } from '@angular/forms';

import { DynamicFieldClass } from '../../../interfaces/dynamicField.class';

@Component({
	selector: 'dynamic-form-autocomplete-field-ngz',
	templateUrl: './dynamic-autocomplete-field-ngz.component.html',
	styleUrls: [ './dynamic-autocomplete-field-ngz.component.scss' ],
	inputs: ['field', 'form', 'state']
})
export class DynamicAutocompleteFieldNgzComponent extends DynamicFieldClass {
	public Validators = Validators;
}
