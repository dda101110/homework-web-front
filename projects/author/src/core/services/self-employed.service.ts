import { HttpClient, HttpBackend } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { SelfEmployed } from '../models/self-employed.model';
import { catchError, map } from 'rxjs/operators';

@Injectable( { providedIn : 'root' } )
export class SelfEmployedService {

	constructor( private http : HttpClient,
		private httpBackend : HttpBackend
	) { 
		this.http = new HttpClient( httpBackend );
	}

	checkSelfEmplpoyee( inNumber : string ) : Observable< boolean > {
		const model : unknown = {
			inn : inNumber,
			requestDate : this.getTodayDate()
		};

		return this.http
			.post<SelfEmployed>( 'https://statusnpd.nalog.ru:443/api/v1/tracker/taxpayer_status', model )
			.pipe( map( ( employee : SelfEmployed ) => { 
				return employee.status ?? false;
			} ),
			catchError( () => {
				return of( false );
			} ) );
	}

	private getTodayDate() : string {
		const today : Date = new Date();

		const dd : number = today.getDate();
		const mm : number = ( today.getMonth() + 1 );

		return [
			today.getFullYear(),
			( mm > 9 ? '' : '0' ) + mm,
			( dd > 9 ? '' : '0' ) + dd
		].join( '-' );
	}
}
