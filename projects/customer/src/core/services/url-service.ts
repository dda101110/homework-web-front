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

	hasShowCheapBonusPopup() : boolean {
		return this.hasQueryParam( 'showCheapBonusPopup' );
	}

	hasShowExpensiveBonusPopup() : boolean {
		return this.hasQueryParam( 'showExpensiveBonusPopup' );
	}

	hasShowPhonePopup() : boolean {
		return this.hasQueryParam( 'showPhonePopup' );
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
