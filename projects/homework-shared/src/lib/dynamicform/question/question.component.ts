import { Component, Input, NgModule } from '@angular/core';
import { UntypedFormGroup, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { QuestionBase } from '../../core/forms/question-base';
import { InputErrorModule } from '../../inputInvalid/inputinvalid';
import { TextInputStyleModule } from '../../inputstyle/textinput/textinput';
import { CheckboxSliderModule } from '../../checkboxslider/checkboxslider';
import { DropdownModule } from '../../dropdown/dropdown';
import { CalendarModule } from '../../calendar/calendar';
import { ShowErrorsComponent } from '../showerrors/showerrors.component';
import { CommonModule } from '@angular/common';
import { InputMaskModule } from '../../inputmask/inputmask';

@Component( {
	selector : 'df-question',
	templateUrl : './question.component.html',
	styleUrls : [
		'./question.less',
		'../../inputstyle/textinput/textinput.less',
		'../../dropdown/dropdown.less'
	],
	standalone : false
} )
export class QuestionComponent {
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	@Input() question : QuestionBase<any>;
	@Input() form : UntypedFormGroup;

	get isValid() : boolean { return this.form.controls[this.question.key].valid; }
}

@NgModule( {
	imports : [
		CommonModule,
		ReactiveFormsModule,
		FormsModule,
		InputErrorModule,
		TextInputStyleModule,
		InputMaskModule,
		CheckboxSliderModule,
		DropdownModule,
		CalendarModule
	],
	declarations : [
		QuestionComponent,
		ShowErrorsComponent
	],
	providers : [
		QuestionComponent
	],
	exports : [
		QuestionComponent
	]
} )

export class QuestionModule { }
