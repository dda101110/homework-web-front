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

		console.log( error );

		this.service.logClientError( param ).subscribe( () => null );
	}
}