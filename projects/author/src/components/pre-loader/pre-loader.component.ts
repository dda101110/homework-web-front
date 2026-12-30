import { LocationStrategy, PathLocationStrategy } from '@angular/common';
import { Component, LOCALE_ID, NgModule } from '@angular/core';

@Component( {
	selector : 'pre-loader',
	templateUrl : './pre-loader.component.html',
	styleUrls : ['./pre-loader.component.less'],
	standalone : false
} )

export class PreLoaderComponent { }

@NgModule( {
	exports : [PreLoaderComponent],
	declarations : [PreLoaderComponent],
	providers : [
		{ provide : LOCALE_ID, useValue : 'ru-RU' },
		{ provide : LocationStrategy, useClass : PathLocationStrategy }
	]
} )

export class PreLoaderModule {
}