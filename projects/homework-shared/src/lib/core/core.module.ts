import { NgModule, ModuleWithProviders, Optional, SkipSelf } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { HttpQueryService } from './services/http-query.service';

@NgModule( {} )
export class CoreModule {
	static forRoot() : ModuleWithProviders<CoreModule> {
		return {
			ngModule : CoreModule,
			providers : [ HttpQueryService, Title ]
		};
	}

	constructor( @Optional() @SkipSelf() parentModule : CoreModule ) {
		if( parentModule ) {
			throw new Error( 'CoreModule is already loaded. Import it in the AppModule only' );
		}
	}
}
