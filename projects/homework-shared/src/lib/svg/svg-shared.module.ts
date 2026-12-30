import { NgModule, LOCALE_ID } from '@angular/core';
import { PathLocationStrategy, LocationStrategy, CommonModule } from '@angular/common';
import { SvgUpload } from './upload/upload.component';
import { SvgPreloader } from './preloader/preloader.component';
import { SvgHwLogo } from './hwlogo/hwlogo.component';
import { SvgSuccess } from './success/success.component';
import { SvgArrow } from './arrow/arrow.component';


@NgModule( {
	imports : [
		CommonModule
	],
	declarations : [
		SvgUpload,
		SvgPreloader,
		SvgHwLogo,
		SvgSuccess,
		SvgArrow
	],
	exports : [
		SvgUpload,
		SvgPreloader,
		SvgHwLogo,
		SvgSuccess,
		SvgArrow
	],
	providers : [
		{ provide : LOCALE_ID, useValue : 'ru-RU' },
		{ provide : LocationStrategy, useClass : PathLocationStrategy },
	]
} )
export class SvgSharedModule { }
