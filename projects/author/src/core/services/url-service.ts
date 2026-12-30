import { Injectable } from '@angular/core';
import { ActivatedRoute, Params, Router } from '@angular/router';

@Injectable()
export class UrlService {
	constructor(
		private router : Router,
		private route : ActivatedRoute ) { }

	hasQueryParam( param : string ) : boolean {
		return this.route.snapshot.queryParams[param] == 'true';
	}

	hasHashParam( param : string ) : boolean {
		return this.route.snapshot.fragment == param.toLowerCase();
	}

	getQueryParam( param : string ) : string {
		return this.route.snapshot.queryParams[ param ];
	}	

	setQueryParam( queryParams : Params ) : void {
		this.router.navigate(
			[],
			{
				relativeTo : this.route,
				queryParams,
				queryParamsHandling : 'merge'
			} );
	}
}
