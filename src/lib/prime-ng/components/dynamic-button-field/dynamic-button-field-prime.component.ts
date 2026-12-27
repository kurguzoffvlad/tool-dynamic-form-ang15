import { Component } from '@angular/core';

import { DynamicFieldClass } from "../../../interfaces/dynamicField.class";

@Component({
	selector: 'dynamic-form-button-field-prime',
	templateUrl: './dynamic-button-field-prime.component.html',
	styleUrls: [ './dynamic-button-field-prime.component.scss' ],
	inputs: [ 'field', 'form', 'state' ]
})
export class DynamicButtonFieldPrimeComponent extends DynamicFieldClass {

}
