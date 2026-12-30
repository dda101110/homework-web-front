import { Component, Input, OnInit } from '@angular/core';
import { AuctionFiltersService } from '../services/auction-filters.service';
import { IsDesktopService } from '../../../../homework-shared/src/lib/core/services/is-desktop-service';

@Component( {
	selector : 'empty-card',
	templateUrl : './empty-card.html',
	styleUrls : ['./empty-card.component.less'],
	standalone : false
} )

export class EmptyCardComponent implements OnInit {
	@Input() Model : boolean;
	title : string = 'Пока это все заказы по заданным фильтрам. Хотите сбросить фильтр?';

	refreshEnabled : boolean = false;

	constructor( private service : AuctionFiltersService,
		private isDesktop : IsDesktopService ) {
		this.isDesktop.subjectIsDesktop.subscribe( x => {
			this.refreshEnabled = x;

			if( !x )
			{
				this.refreshEnabled = true;

				return;
			}

			this.service.subjectsLoaded.subscribe( x => {
				this.refreshEnabled = x;
			} );

			this.refreshEnabled = this.service.authorSubjects.length > 0;
		} );
	}

	ngOnInit() : void {
		if( this.Model )
		{
			this.title = 'Заказы не найдены';
		}
	}

	refreshFilter() : void {
		if( !this.refreshEnabled )
			return;

		this.service.refreshAndInitFilterEmitter.next( true );
	}
}