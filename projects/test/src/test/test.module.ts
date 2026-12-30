import { NgModule, LOCALE_ID } from '@angular/core';
import { PathLocationStrategy, LocationStrategy, CommonModule } from '@angular/common';
import { TestRoutingModule } from './test-routing.module';
import { TestRootComponent } from './root/test-root.component';
import { FirstTabComponent } from './first-tab/first-tab.component';
import { SecondTabComponent } from './second-tab/second-tab.component';
import { ButtonsTestBlockComponent } from './buttons-test-block/buttons-test-block.component';
import { PopupTestBlockComponent } from './popup-test-block/popup-test-block.component';
import { FormTestBlockComponent } from './form-test-block/form-test-block.component';
import { SliderTestBlockComponent } from './slider-test-block/slider-test-block.component';
import { ReactiveFormsModule } from '@angular/forms';
import { OrderCreationService } from '../../../customer/src/api-service/api-service';
import { FilesService } from '../../../homework-shared/src/lib/api-service/shared-api-service';
import { QuestionService } from '../../../homework-shared/src/lib/dynamicform/question.service';
import { ButtonModule, CheckboxSliderModule, DynamicFormModule, FileuploaderModule, PopupModule, TabsModule } from '../../../homework-shared/src/public-api';
import { PageContentTemplateModule } from '../../../customer/src/core/content/page-content-template.module';

@NgModule( {
	imports : [
		CommonModule,
		TestRoutingModule,
		PageContentTemplateModule,
		ButtonModule,
		PopupModule,
		DynamicFormModule,
		TabsModule,
		CheckboxSliderModule,
		FileuploaderModule,
		ReactiveFormsModule
	],
	declarations : [
		TestRootComponent,
		FirstTabComponent,
		SecondTabComponent,
		ButtonsTestBlockComponent,
		PopupTestBlockComponent,
		FormTestBlockComponent,
		SliderTestBlockComponent
	],
	providers : [
		{ provide : LOCALE_ID, useValue : 'ru-RU' },
		{ provide : LocationStrategy, useClass : PathLocationStrategy },
		QuestionService,
		OrderCreationService,
		FilesService
	]
} )

export class TestModule { }
