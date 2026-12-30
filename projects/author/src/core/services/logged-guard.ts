import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, RouterStateSnapshot } from '@angular/router';
import { AuthService } from './auth.service';
import { Observable, combineLatest } from 'rxjs';
import { AppCacheService } from '../../app/services/app-cache-service';
import { AuthorStatus } from '../../api-service/api-service';

@Injectable( { providedIn : 'root' } )
export class LoggedGuard implements CanActivate {
	constructor( private authService : AuthService,
				private appCacheService : AppCacheService ) {}

	canActivate( next : ActivatedRouteSnapshot, state : RouterStateSnapshot ) : boolean {
		const loggedIn$ : Observable<boolean> = this.authService.isLogged;
		const status$ : Observable<AuthorStatus> = this.appCacheService.status;
		
		// eslint-disable-next-line @typescript-eslint/typedef
		combineLatest( [ loggedIn$, status$ ] ).subscribe( ( [ x, y ] ) =>{
			if ( x && y != AuthorStatus.EnteredEmail ) {
				const array : string[] = window.location.href.split( '/' );
				window.location.href = window.location.origin + '/' + array[3];
				return false;
			}
		} );
		return true;
	}
}