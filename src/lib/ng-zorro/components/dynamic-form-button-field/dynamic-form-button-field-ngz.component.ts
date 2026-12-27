import { Component } from '@angular/core';

import { DynamicFieldClass } from "../../../interfaces/dynamicField.class";

@Component({
	selector: 'dynamic-form-button-field-ngz',
	templateUrl: './dynamic-form-button-field-ngz.component.html',
	styleUrls: [ './dynamic-form-button-field-ngz.component.scss' ],
	inputs: [ 'field', 'form', 'state' ]
})
export class DynamicFormButtonFieldNgzComponent extends DynamicFieldClass {

}
