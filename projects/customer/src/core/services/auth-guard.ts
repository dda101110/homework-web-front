import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, RouterStateSnapshot } from '@angular/router';
import { AppCacheService } from '../../app/services/app-cache-service';
import { AuthService } from './auth.service';

@Injectable( { providedIn : 'root' } )
export class AuthGuard implements CanActivate {
	constructor(
		private authService : AuthService,
		private appCahe : AppCacheService ) { }

	canActivate( next : ActivatedRouteSnapshot, state : RouterStateSnapshot ) {
		const loggedIn$ = this.authService.isLogged;
		loggedIn$.subscribe( loggedIn => {
			if( !loggedIn ) {
				this.appCahe.hmwkWithReturnUrl.subscribe( hmwkUrl => {
					window.location.href = hmwkUrl + window.location.href;
				} );
			}
		} );
		return loggedIn$;
	}
}
