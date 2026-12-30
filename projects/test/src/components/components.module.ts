import { NgModule, LOCALE_ID } from '@angular/core';
import { PathLocationStrategy, LocationStrategy, CommonModule } from '@angular/common';
import { ComponentsComponent } from './root/components.component';
import { ComponentsRoutingModule } from './components-routing.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AutocompleteModule, ButtonModule, CalendarModule, CheckboxSliderModule, DropdownModule, DynamicFormModule, InputMaskModule, PhoneCountryModule, PopupModule, TextInputStyleModule } from '../../../../dist/homework-shared';
import { QuestionService } from '../../../homework-shared/src/lib/dynamicform/question.service';

@NgModule( {
	imports : [
		CommonModule,
		ComponentsRoutingModule,
		DynamicFormModule,
		ButtonModule,
		DropdownModule,
		CheckboxSliderModule,
		PopupModule,
		CalendarModule,
		FormsModule,
		ReactiveFormsModule,
		InputMaskModule,
		TextInputStyleModule,
		PhoneCountryModule,
		AutocompleteModule,
		TextInputStyleModule,
		//ApiServicesModule

	],
	declarations : [
		ComponentsComponent
	],
	providers : [
		{ provide : LOCALE_ID, useValue : 'ru-RU' },
		{ provide : LocationStrategy, useClass : PathLocationStrategy },
		QuestionService
	]
} )

export class ComponentsModule { }
