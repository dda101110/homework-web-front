import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { DynamicFormComponent } from './form/dynamic-form.component';
import { QuestionModule } from './question/question.component';
import { GroupedQuestionsPipe } from './form/grouped-questions.pipe';

@NgModule( {
	imports : [
		CommonModule,
		FormsModule,
		ReactiveFormsModule,
		QuestionModule
	],
	declarations : [
		DynamicFormComponent,
		GroupedQuestionsPipe
	],
	providers : [
		DynamicFormComponent
	],
	exports : [
		DynamicFormComponent
	]
} )

export class DynamicFormModule { }
