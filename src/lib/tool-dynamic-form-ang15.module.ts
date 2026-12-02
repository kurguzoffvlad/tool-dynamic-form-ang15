import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { MatSelectModule } from "@angular/material/select";
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from "@angular/material/icon";
import { MatAutocompleteModule } from "@angular/material/autocomplete";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatCheckboxModule } from "@angular/material/checkbox";
import { MatButtonModule } from "@angular/material/button";

import { DateAdapter, MAT_DATE_FORMATS, MAT_DATE_LOCALE } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MomentDateAdapter, MAT_MOMENT_DATE_FORMATS } from '@angular/material-moment-adapter';

import { ToolDynamicFormAng15Component } from './tool-dynamic-form-ang15.component';
import { DynamicInputFormComponent } from './dynamic-input-field/dynamic-input-field.component';
import { DynamicCheckboxFieldComponent } from './dynamic-checkbox-field/dynamic-checkbox-field.component';
import { DynamicPasswordFieldComponent } from './dynamic-password-field/dynamic-password-field.component';
import { DynamicEmailFieldComponent } from './dynamic-email-field/dynamic-email-field.component';
import { DynamicLabelComponent } from './dynamic-label/dynamic-label.component';
import { DynamicSelectFieldComponent } from './dynamic-select-field/dynamic-select-field.component';
import { DynamicGroupComponent } from './dynamic-group/dynamic-group.component';
import { DynamicRadioFieldComponent } from './dynamic-radio-field/dynamic-radio-field.component';
import { DynamicErrorComponent } from './dynamic-error/dynamic-error.component';
import { DynamicNumberFieldComponent } from './dynamic-number-field/dynamic-number-field.component';
import { DynamicDatepickerFieldComponent } from './dynamic-datepicker-field/dynamic-datepicker-field.component';
import { DynamicTextareaFieldComponent } from './dynamic-textarea-field/dynamic-textarea-field.component';
import { DynamicAutocompleteFieldComponent } from './dynamic-autocomplete-field/dynamic-autocomplete-field.component';
import {
	DynamicDatetimepickerFieldComponent,
} from './dynamic-datetimepicker-field/dynamic-datetimepicker-field.component';
import { MatRadioModule } from "@angular/material/radio";
import { DynamicFormMatButtonFieldComponent } from './dynamic-form-mat-button-field/dynamic-form-mat-button-field.component';
import { NumberFormatterDirective } from "./Directives/number-formatter.directive";

@NgModule({
	declarations: [
		ToolDynamicFormAng15Component,
		DynamicAutocompleteFieldComponent,
		DynamicCheckboxFieldComponent,
		DynamicDatepickerFieldComponent,
		DynamicDatetimepickerFieldComponent,
		DynamicEmailFieldComponent,
		DynamicErrorComponent,
		DynamicGroupComponent,
		DynamicInputFormComponent,
		DynamicLabelComponent,
		DynamicNumberFieldComponent,
		DynamicPasswordFieldComponent,
		DynamicRadioFieldComponent,
		DynamicSelectFieldComponent,
		DynamicTextareaFieldComponent,
		DynamicFormMatButtonFieldComponent,
		NumberFormatterDirective,
	],
	imports: [
		CommonModule,             // Обязательно (включает NgClass, NgIf, NgFor)
		FormsModule,
		ReactiveFormsModule,
		MatInputModule,           // Для <input matInput>
		MatFormFieldModule,       // Для <mat-form-field> (БЫЛО ПРОПУЩЕНО)
		MatSelectModule,          // Для <mat-select>
		MatIconModule,            // Для <mat-icon>
		MatDatepickerModule,      // Для datepicker
		MatAutocompleteModule,    // Для autocomplete
		MatRadioModule,           // Если используется <mat-radio-group>
		MatCheckboxModule,        // Если используется <mat-checkbox>
		MatButtonModule,          // Если используется mat-button / mat-icon-button
	],
	exports: [
		ToolDynamicFormAng15Component,
		NumberFormatterDirective,
	],
	providers: [
		{ provide: DateAdapter, useClass: MomentDateAdapter, deps: [MAT_DATE_LOCALE] },
		{ provide: MAT_DATE_FORMATS, useValue: MAT_MOMENT_DATE_FORMATS },
	]
})
export class ToolDynamicFormAng15Module {
}
