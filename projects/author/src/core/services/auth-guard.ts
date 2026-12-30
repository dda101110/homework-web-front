import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, RouterStateSnapshot } from '@angular/router';
import { AuthService } from './auth.service';
import { AppCacheService } from '../../app/services/app-cache-service';
import { Observable } from 'rxjs';

@Injectable( { providedIn : 'root' } )
export class AuthGuard implements CanActivate {
	constructor(
		private authService : AuthService,
		private appCahe : AppCacheService ) {}

	canActivate( next : ActivatedRouteSnapshot, state : RouterStateSnapshot ) : Observable<boolean> {
		const loggedIn$ : Observable<boolean> = this.authService.isLogged;
		loggedIn$.subscribe( loggedIn => {
			if( loggedIn )
				return;

			this.appCahe.hmwkWithReturnUrl.subscribe( hmwkUrl => {
				window.location.href = hmwkUrl + window.location.href;
			} );
		} );
		return loggedIn$;
	}
}