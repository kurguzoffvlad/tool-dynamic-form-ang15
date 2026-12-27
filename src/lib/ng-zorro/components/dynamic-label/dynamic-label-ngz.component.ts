import { Component } from '@angular/core';
import { Validators } from '@angular/forms';

import { DynamicFieldClass } from '../../../interfaces/dynamicField.class';

@Component({
  selector: 'dynamic-form-label-ngz',
  templateUrl: './dynamic-label-ngz.component.html',
  styleUrls: ['./dynamic-label-ngz.component.scss'],
	inputs: ['field', 'form', 'state']
})
export class DynamicLabelNgzComponent extends DynamicFieldClass {
	public Validators = Validators;
}
