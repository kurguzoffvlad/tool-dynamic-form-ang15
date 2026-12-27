import { Component } from '@angular/core';
import { Validators } from '@angular/forms';

import { DynamicFieldClass } from '../../../interfaces/dynamicField.class';

@Component({
  selector: 'dynamic-form-select-field-ngz',
  templateUrl: './dynamic-select-field-ngz.component.html',
  styleUrls: ['./dynamic-select-field-ngz.component.scss'],
	inputs: ['field', 'form', 'state']
})
export class DynamicSelectFieldNgzComponent extends DynamicFieldClass {
	public Validators = Validators;
}
