import { NgModule, ModuleWithProviders, Optional, SkipSelf } from '@angular/core';
import { Title } from '@angular/platform-browser';

import { AuthService } from './services/auth.service';
import { AuthGuard } from './services/auth-guard';

@NgModule( {} )
export class CoreModule {
	static forRoot() : ModuleWithProviders<CoreModule> {
		return {
			ngModule : CoreModule,
			providers : [  Title, AuthService, AuthGuard ]
		};
	}

	constructor( @Optional() @SkipSelf() parentModule : CoreModule ) {
		if( parentModule ) {
			throw new Error( 'CoreModule is already loaded. Import it in the AppModule only' );
		}
	}
}
