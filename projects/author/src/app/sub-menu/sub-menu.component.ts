import { Component, Input } from '@angular/core';
import { SubMenuType } from '../models/sub-menu-type.enum';
import { AppCacheService } from '../services/app-cache-service';

@Component( {
	selector : 'sub-menu',
	templateUrl : './sub-menu.html',
	styleUrls : ['./sub-menu.component.less'],
	standalone : false
} )

export class SubMenuComponent {
	subMenuTypeEnum = SubMenuType;
	@Input() type : SubMenuType;

	signoutUrl : string;
	constructor( private appCacheService : AppCacheService ) {
		this.appCacheService.signoutUrl.subscribe( x => {
			this.signoutUrl = x;
		} );
	}

	click() : void {
		localStorage.removeItem( 'auctionFilter' );
	}
}
