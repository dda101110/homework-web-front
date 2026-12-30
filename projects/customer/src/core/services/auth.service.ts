import { Injectable } from '@angular/core';
import { Observable, ReplaySubject } from 'rxjs';
import { RootService } from '../../api-service/api-service';
import { AppCacheService } from '../../app/services/app-cache-service';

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
		private appCache : AppCacheService ) {
	}

	private loadIsLogged() : void {
		if( this.load ) {
			return;
		}
		this.load = true;

		this.loginService.getLoginModel().subscribe( model => {
			this.appCache.setHmwkWithReturnUrl( model.hmwkWithReturnUrl );
			this.appCache.setIsMobileApp( model.isAndroidApplication || model.isIosApplication );
			this.appCache.setIsIosMobileApp( model.isIosApplication );
			this._isLogged.next( model.isLoggedIn );
		} );
	}
}