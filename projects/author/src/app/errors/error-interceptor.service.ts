import { HttpErrorResponse, HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { EMPTY, Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { AuthService } from '../../core/services/auth.service';
import { AppCacheService } from '../services/app-cache-service';


@Injectable()
export class HttpErrorInterceptor implements HttpInterceptor {
	constructor(
		private router : Router,
		private appCahe : AppCacheService,
		private authService : AuthService ) {
	}

	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	intercept( request : HttpRequest<any>, next : HttpHandler ) : Observable<HttpEvent<any>> {

		return next.handle( request ).pipe(
			catchError( ( error : HttpErrorResponse ) => {
				if( error.status == 500 ) {
					this.router.navigateByUrl( 'server-error', { skipLocationChange : true } );
					return EMPTY;
				}

				if( error.status == 403 ) {
					this.appCahe.isForbiddenForOrder.next( this.router.url.indexOf( 'orders/' ) > -1 );
					this.router.navigateByUrl( 'forbidden', { skipLocationChange : true } );
					return EMPTY;
				}

				if( error.status == 404 ) {
					this.router.navigateByUrl( 'not-found', { skipLocationChange : true } );
					return EMPTY;
				}

				if( error.status == 401 ) {
					this.loadHmwkUrlIfEmpty();
					this.appCahe.hmwkWithReturnUrl.subscribe( hmwkUrl => {
						window.location.href = hmwkUrl + window.location.href;
					} );
					return;
				}

				if( error.status == 400 ) {
					return throwError( error );
				}

				if( error.error instanceof Error ) {
					console.error( 'An error occurred:', error.error.message );
				} else {
					console.error( `Backend returned code ${ error.status }, body was: ${ error.error }` );
				}

				return EMPTY;
			} )
		);
	}

	loadHmwkUrlIfEmpty() : void {
		this.authService.isLogged.subscribe();
	}
}
