/* eslint-disable @typescript-eslint/no-explicit-any */
import { Injectable } from '@angular/core';
import { SystemMessage } from '../models/system-message.model';
import { from } from 'rxjs';
import { GlobalEventService } from '../services/global-event.service';

@Injectable()
export class HttpQueryService {
	constructor( private eventService : GlobalEventService ) {
	}

	sendFile( url : string, file : any, progressCallback : ( x : number ) => void = null, hideErrors : boolean = true ) : any {    
		return from( new Promise( ( resolve, reject ) => {
			const formData : FormData = new FormData();
			const xhr : XMLHttpRequest = new XMLHttpRequest();

			formData.append( 'file', file );

			if( progressCallback ) {
				xhr.upload.onprogress = ( ev : ProgressEvent ) => {
					if( !ev.lengthComputable )
						return;

					const progress : number = Math.round( ev.loaded / ev.total * 100 );

					progressCallback( progress );
				};
			}

			xhr.onreadystatechange = () => {
				if( xhr.readyState === 4 ) {
					if( xhr.status === 200 ) {
						return resolve( this.parceResponse( JSON.parse( xhr.response ), hideErrors ) );
					}
					else {
						return reject( xhr.response );
					}
				}
			};

			xhr.open( 'POST', url, true );
			xhr.send( formData );
		} ) );   
	}

	private parceResponse( responseData : any, hideErrors : boolean ) : any {
		if( responseData.Status === 401 )
			window.location.href = window.location.host;

		if( responseData.Status !== 200 && !hideErrors ) {
			this.eventService.trigger( 'system-message-show', new SystemMessage( responseData.Message, 'Ошибка' ) );
		}

		return responseData.Data;
	}
}
