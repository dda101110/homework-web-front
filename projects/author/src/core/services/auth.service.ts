import { Injectable } from '@angular/core';
import { Observable, ReplaySubject } from 'rxjs';
import { AuthorStatus, RootService } from '../../api-service/api-service';
import { AppCacheService } from '../../app/services/app-cache-service';
import { OnBoardingService } from '../../onboarding/service/onboarding.service';

@Injectable( { providedIn : 'root' } )
export class AuthService {
	load : boolean = false;
	private _isLogged = new ReplaySubject<boolean>( 1 );

	get isLogged() : Observable<boolean> {
		this.loadIsLogged();
		return this._isLogged;
	}

	constructor(
		private loginService : RootService,
		private appCache : AppCacheService,
		private onBoardingService : OnBoardingService ) {
	}

	public clear() : void {
		this.load = false;
		this._isLogged = new ReplaySubject<boolean>( 1 );
	}

	private loadIsLogged() : void {
		if( this.load ) {
			return;
		}
		this.load = true;

		this.loginService.getLoginModel().subscribe( model => {
			this.appCache.setLoginModel( model.value );
			this._isLogged.next( model.value.isLoogedIn );
			if( model.value.isLoogedIn && model.value.authorStatus != AuthorStatus.EnteredEmail ) {
				this.onBoardingService.updateDemoInline();
			}
		} );
	}	
}