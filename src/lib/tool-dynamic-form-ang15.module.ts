import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { DateAdapter, MAT_DATE_FORMATS, MAT_DATE_LOCALE } from '@angular/material/core';
import { MomentDateAdapter, MAT_MOMENT_DATE_FORMATS } from '@angular/material-moment-adapter';

import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatRadioModule } from "@angular/material/radio";
import { MatSelectModule } from "@angular/material/select";
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from "@angular/material/icon";
import { MatAutocompleteModule } from "@angular/material/autocomplete";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatCheckboxModule } from "@angular/material/checkbox";
import { MatButtonModule } from "@angular/material/button";

import { NzFormModule } from "ng-zorro-antd/form";
import { NzInputModule } from "ng-zorro-antd/input";
import { NzInputNumberModule } from "ng-zorro-antd/input-number";
import { NzSelectModule } from "ng-zorro-antd/select";
import { NzCheckboxModule } from "ng-zorro-antd/checkbox";
import { NzRadioModule } from "ng-zorro-antd/radio";
import { NzButtonModule } from "ng-zorro-antd/button";
import { NzDatePickerModule } from "ng-zorro-antd/date-picker";
import { NzAutocompleteModule } from "ng-zorro-antd/auto-complete";

import { NumberFormatterDirective } from "./directives/number-formatter.directive";

import { DynamicErrorAllComponent } from "./core/dynamic-error/dynamic-error.component";
import { DynamicGroupAllComponent } from "./core/dynamic-group/dynamic-group.component";

import { ToolDynamicFormAng15Component } from './material/tool-dynamic-form-ang15.component';
import { DynamicEmailFieldComponent } from './material/components/dynamic-email-field/dynamic-email-field.component';
import { DynamicInputFormComponent } from './material/components/dynamic-input-field/dynamic-input-field.component';
import { DynamicCheckboxFieldComponent } from './material/components/dynamic-checkbox-field/dynamic-checkbox-field.component';
import { DynamicPasswordFieldComponent } from './material/components/dynamic-password-field/dynamic-password-field.component';
import { DynamicLabelComponent } from './material/components/dynamic-label/dynamic-label.component';
import { DynamicSelectFieldComponent } from './material/components/dynamic-select-field/dynamic-select-field.component';
import { DynamicRadioFieldComponent } from './material/components/dynamic-radio-field/dynamic-radio-field.component';
import { DynamicNumberFieldComponent } from './material/components/dynamic-number-field/dynamic-number-field.component';
import { DynamicDatepickerFieldComponent } from './material/components/dynamic-datepicker-field/dynamic-datepicker-field.component';
import { DynamicTextareaFieldComponent } from './material/components/dynamic-textarea-field/dynamic-textarea-field.component';
import { DynamicAutocompleteFieldComponent } from './material/components/dynamic-autocomplete-field/dynamic-autocomplete-field.component';
import { DynamicDatetimepickerFieldComponent } from './material/components/dynamic-datetimepicker-field/dynamic-datetimepicker-field.component';
import { DynamicFormMatButtonFieldComponent } from './material/components/dynamic-form-mat-button-field/dynamic-form-mat-button-field.component';

import { ToolDynamicFormNgzComponent } from "./ng-zorro/tool-dynamic-form-ngz.component";
import { DynamicEmailFieldNgzComponent } from "./ng-zorro/components/dynamic-email-field/dynamic-email-field.component";
import { DynamicInputFieldNgzComponent } from "./ng-zorro/components/dynamic-input-field/dynamic-input-field-ngz.component";
import { DynamicTextareaFieldNgzComponent } from "./ng-zorro/components/dynamic-textarea-field/dynamic-textarea-field-ngz.component";
import { DynamicNumberFieldNgzComponent } from "./ng-zorro/components/dynamic-number-field/dynamic-number-field-ngz.component";
import { DynamicPasswordFieldNgzComponent } from "./ng-zorro/components/dynamic-password-field/dynamic-password-field-ngz.component";
import { DynamicCheckboxFieldNgzComponent } from "./ng-zorro/components/dynamic-checkbox-field/dynamic-checkbox-field-ngz.component";
import { DynamicSelectFieldNgzComponent } from "./ng-zorro/components/dynamic-select-field/dynamic-select-field-ngz.component";
import { DynamicRadioFieldNgzComponent } from "./ng-zorro/components/dynamic-radio-field/dynamic-radio-field-ngz.component";
import { DynamicLabelNgzComponent } from "./ng-zorro/components/dynamic-label/dynamic-label-ngz.component";
import { DynamicAutocompleteFieldNgzComponent } from "./ng-zorro/components/dynamic-autocomplete-field/dynamic-autocomplete-field-ngz.component";
import { DynamicDatepickerFieldNgzComponent } from "./ng-zorro/components/dynamic-datepicker-field/dynamic-datepicker-field-ngz.component";
import { DynamicFormButtonFieldNgzComponent } from "./ng-zorro/components/dynamic-form-button-field/dynamic-form-button-field-ngz.component";
import { DynamicDatetimepickerFieldNgzComponent } from "./ng-zorro/components/dynamic-datetimepicker-field/dynamic-datetimepicker-field-ngz.component";

import { AutoCompleteModule } from "primeng/autocomplete";
import { InputNumberModule } from "primeng/inputnumber";
import { PasswordModule } from "primeng/password";

import { ToolDynamicFormPrimeComponent } from "./prime-ng/tool-dynamic-form-prime.component";
import { DynamicAutocompleteFieldPrimeComponent } from "./prime-ng/components/dynamic-autocomplete-field/dynamic-autocomplete-field-prime.component";
import { DynamicEmailFieldPrimeComponent } from "./prime-ng/components/dynamic-email-field/dynamic-email-field-prime.component";
import { DynamicInputFieldPrimeComponent } from "./prime-ng/components/dynamic-input-field/dynamic-input-field-prime.component";
import { DynamicTextareaFieldPrimeComponent } from "./prime-ng/components/dynamic-textarea-field/dynamic-textarea-field-prime.component";
import { DynamicNumberFieldPrimeComponent } from "./prime-ng/components/dynamic-number-field/dynamic-number-field-prime.component";
import { DynamicPasswordFieldPrimeComponent } from "./prime-ng/components/dynamic-password-field/dynamic-password-field-prime.component";
import {
	DynamicCheckboxFieldPrimeComponent
} from "./prime-ng/components/dynamic-checkbox-field/dynamic-checkbox-field-prime.component";
import { CheckboxModule } from "primeng/checkbox";
import {
	DynamicSelectFieldPrimeComponent
} from "./prime-ng/components/dynamic-select-field/dynamic-select-field-prime.component";
import { DropdownModule } from "primeng/dropdown";
import {
	DynamicRadioFieldPrimeComponent
} from "./prime-ng/components/dynamic-radio-field/dynamic-radio-field-prime.component";
import { RadioButtonModule } from "primeng/radiobutton";
import { DynamicLabelPrimeComponent } from "./prime-ng/components/dynamic-label/dynamic-label-prime.component";
import {
	DynamicDatepickerFieldPrimeComponent
} from "./prime-ng/components/dynamic-datepicker-field/dynamic-datepicker-field-prime.component";
import { CalendarModule } from "primeng/calendar";
import {
	DynamicDatetimepickerFieldPrimeComponent
} from "./prime-ng/components/dynamic-datetimepicker-field/dynamic-datetimepicker-field-prime.component";
import {
	DynamicButtonFieldPrimeComponent
} from "./prime-ng/components/dynamic-button-field/dynamic-button-field-prime.component";


@NgModule({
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
		NzFormModule,
		NzInputModule,
		NzSelectModule,
		NzCheckboxModule,
		NzRadioModule,
		NzButtonModule,
		NzDatePickerModule,
		NzAutocompleteModule,
		NzInputNumberModule,

		AutoCompleteModule,
		InputNumberModule,
		PasswordModule,
		CheckboxModule,
		DropdownModule,
		RadioButtonModule,
		CalendarModule,
	],
	declarations: [
		DynamicErrorAllComponent,
		DynamicGroupAllComponent,
		NumberFormatterDirective,

		ToolDynamicFormAng15Component,
		DynamicEmailFieldComponent,
		DynamicAutocompleteFieldComponent,
		DynamicCheckboxFieldComponent,
		DynamicDatepickerFieldComponent,
		DynamicDatetimepickerFieldComponent,
		DynamicInputFormComponent,
		DynamicLabelComponent,
		DynamicNumberFieldComponent,
		DynamicPasswordFieldComponent,
		DynamicRadioFieldComponent,
		DynamicSelectFieldComponent,
		DynamicTextareaFieldComponent,
		DynamicFormMatButtonFieldComponent,

		ToolDynamicFormNgzComponent,
		DynamicEmailFieldNgzComponent,
		DynamicInputFieldNgzComponent,
		DynamicTextareaFieldNgzComponent,
		DynamicNumberFieldNgzComponent,
		DynamicPasswordFieldNgzComponent,
		DynamicCheckboxFieldNgzComponent,
		DynamicSelectFieldNgzComponent,
		DynamicRadioFieldNgzComponent,
		DynamicLabelNgzComponent,
		DynamicAutocompleteFieldNgzComponent,
		DynamicDatepickerFieldNgzComponent,
		DynamicFormButtonFieldNgzComponent,
		DynamicDatetimepickerFieldNgzComponent,

		ToolDynamicFormPrimeComponent,
		DynamicAutocompleteFieldPrimeComponent,
		DynamicEmailFieldPrimeComponent,
		DynamicInputFieldPrimeComponent,
		DynamicTextareaFieldPrimeComponent,
		DynamicNumberFieldPrimeComponent,
		DynamicPasswordFieldPrimeComponent,
		DynamicCheckboxFieldPrimeComponent,
		DynamicSelectFieldPrimeComponent,
		DynamicRadioFieldPrimeComponent,
		DynamicLabelPrimeComponent,
		DynamicDatepickerFieldPrimeComponent,
		DynamicDatetimepickerFieldPrimeComponent,
		DynamicButtonFieldPrimeComponent,
	],
	exports: [
		ToolDynamicFormAng15Component,
		ToolDynamicFormNgzComponent,
		ToolDynamicFormPrimeComponent,
		NumberFormatterDirective,
	],
	providers: [
		{ provide: DateAdapter, useClass: MomentDateAdapter, deps: [MAT_DATE_LOCALE] },
		{ provide: MAT_DATE_FORMATS, useValue: MAT_MOMENT_DATE_FORMATS },
	]
})
export class ToolDynamicFormAng15Module {
}
