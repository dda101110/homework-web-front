import { Component } from '@angular/core';
import { OffersService, ServiceModel, WorkTypeEnum } from '../../api-service/api-service';
import { Router } from '@angular/router';

@Component( {
	selector : 'o-services',
	templateUrl : './services.component.html',
	styleUrls : ['./services.component.less'],
	standalone : false
} )
export class ServicesComponent {

	services : ServiceModel[];
	constructor( private offersService : OffersService,
		private router : Router ) {
		this.offersService.getServices().subscribe( x => {
			this.services = x;
			for( const service of this.services ) {
				if( !service.price ) {
					continue;
				}
				service.price = service.price.replace( 'рублей', '₽' ).replace( 'руб.', '₽' ).replace( 'руб', '₽' );
			}
		} );
	}

	onClick( selectedWorkType : WorkTypeEnum ) : void {
		this.router.navigate( ['create'], { state : { selectedWorkType : selectedWorkType } } );
	}
}
