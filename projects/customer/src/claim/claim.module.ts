import { CommonModule, LocationStrategy, PathLocationStrategy } from '@angular/common';
import { LOCALE_ID, NgModule } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { SixthStepComponent } from './sixth-step/sixth-step.component';
import { ApiServicesModule } from '../api-service-module/api-service.module';
import { ClaimService } from '../api-service/api-service';
import { BinaryButtonsModule } from 'homework-shared';
import { ButtonModule, DynamicFormModule, FileuploaderModule } from 'homework-shared';
import { PageContentTemplateModule } from '../core/content/page-content-template.module';
import { SvgModule } from '../svg/svg.module';
import { ClaimPageComponent } from './claim-page/claim-page.component';
import { ClaimRoutingModule } from './claim-routing.module';
import { FifthStepComponent } from './fifth-step/fifth-step.component';
import { FirstStepComponent } from './first-step/first-step.component';
import { FourthStepComponent } from './fourth-step/fourth-step.component';
import { ClaimComponent } from './root/claim.component';
import { SecondStepComponent } from './second-step/second-step.component';
import { ClaimClientService } from './services/claim-client-service';
import { ThirdStepComponent } from './third-step/third-step.component';
import { WarningComponent } from './warning/warning.component';
import { FilesService } from 'homework-shared';
import { PreventDoubleSubmitModule } from 'homework-shared';

@NgModule( {
	imports : [
		CommonModule,
		PageContentTemplateModule,
		PreventDoubleSubmitModule,
		ButtonModule,
		ApiServicesModule,
		SvgModule,
		DynamicFormModule,
		ReactiveFormsModule,
		ClaimRoutingModule,
		BinaryButtonsModule,
		FileuploaderModule
	],
	declarations : [
		ClaimComponent,
		ClaimPageComponent,
		FirstStepComponent,
		SecondStepComponent,
		ThirdStepComponent,
		FourthStepComponent,
		FifthStepComponent,
		SixthStepComponent,
		WarningComponent
	],
	providers : [
		{ provide : LOCALE_ID, useValue : 'ru-RU' },
		{ provide : LocationStrategy, useClass : PathLocationStrategy },
		ClaimService,
		ClaimClientService,
		FilesService
	]
} )

export class ClaimModule { }
