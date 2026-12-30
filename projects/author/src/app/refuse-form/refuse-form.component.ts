import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { AppCacheService } from '../services/app-cache-service';
import { ApiResponseStatus, AuthorStatus, RootService } from '../../api-service/api-service';

@Component( {
	selector : 'app-refuse-form',
	templateUrl : './refuse-form.html',
	styleUrls : ['./refuse-form.component.less'],
	standalone : false
} )
export class RefuseFormComponent {

	@Input() title : string;
	errorMessage : string;
	constructor( private router : Router,
		private appCacheService : AppCacheService,
		private apiService : RootService ) { }

	click() : void {
		this.apiService.refusedAuthorToWork().subscribe( x => {
			if( x.status != ApiResponseStatus.Ok ) {
				this.errorMessage = x.errorMessage;
				return;
			}

			this.appCacheService.status.next( AuthorStatus.Active );
		} );
	}
}
