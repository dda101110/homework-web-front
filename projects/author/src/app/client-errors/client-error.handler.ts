import { ErrorHandler, Injectable } from '@angular/core';
import { ClientError, ClientLoggerService } from '../../api-service/api-service';

@Injectable()
export class ClientErrorHandler implements ErrorHandler {
	constructor( private service : ClientLoggerService ) {

	}

	handleError( error : Error ) : void {
		const param : ClientError = new ClientError();
		param.name = error.name;
		param.message = error.message;
		param.stack = error.stack;
		param.referer = document.referrer;
		const logger : ClientLoggerService = this.service;

		console.log( error );

		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		( window as any ).sourceMappedStackTrace.mapStackTrace( error.stack, function( mappedStack : string[] ) {
			param.stack = mappedStack.join( '\n' );

			logger.logClientError( param ).subscribe( () => null );
		} );
	}
}