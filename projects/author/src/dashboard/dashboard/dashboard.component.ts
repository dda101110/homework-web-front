import { Component } from '@angular/core';
import { AuthorTargetedEventGroup, DashboardService, EventModel, } from '../../api-service/api-service';
import { IsDesktopService } from '../../../../homework-shared/src/lib/core/services/is-desktop-service';
import { DashboardContentService } from '../services/dashboard-content.service';
import { ApiResponseStatus } from '../../../../customer/src/api-service/api-service';
import { animate, state, style, transition, trigger } from '@angular/animations';

@Component( {
	selector : 'dashboard-comp',
	templateUrl : './dashboard.html',
	styleUrls : ['./dashboard.component.less'],
	animations : [
		trigger( 'inOutAnimation', [
			state( 'in', style( { opacity : 1 } ) ),
			transition( ':enter', [ style( { opacity : '0' } ), animate( '.5s ease-out', style( { opacity : '1' } ) ) ] ),
			transition( ':leave', [ style( { opacity : '1' } ), animate( '.5s ease-out', style( { opacity : '0' } ) ) ] ),
		] ),
	],
	standalone : false
} )

export class DashboardComponent {
	groupEnum = AuthorTargetedEventGroup;

	notifications : EventModel[];
	isDesktop : boolean = false;

	onlyNew : boolean = true;
	onlyOrders : boolean = false;
	page : number = 1;

	moreAvailable : boolean = true;
	loading : boolean = false;

	constructor( private apiService : DashboardService,
		private dashboardContentService : DashboardContentService,
		private isDesktopService : IsDesktopService ) {
		this.refresh();

		this.isDesktopService.subjectIsDesktop.subscribe( x => {
			this.isDesktop = x;
		} );
	}

	onlyNewFilter() : void {
		this.onlyNew = !this.onlyNew;
		this.refresh();
	}

	onlyOrdersFilter() : void {
		this.onlyOrders = !this.onlyOrders;
		this.refresh();
	}

	loadMore() : void {
		this.loading = true;
		this.page += 1;

		this.update();
	}

	getGroupName( val : number ) : string {
		return this.dashboardContentService.getEventGroupName( val );
	}

	setIsRead( index : number ) : void {
		const notification : EventModel = this.notifications[ index ];
		notification.isRead = true;

		this.apiService.readEvent( notification.id ).subscribe( x => {
			if( x.status == ApiResponseStatus.Ok )
				return;

			notification.isRead = false;
		} );

		if( !this.onlyNew )
			return;

		this.notifications.splice( index, 1 );
	}

	private refresh() : void {
		this.page = 1;
		this.notifications = [];

		this.update();
	}

	private update() : void {
		this.apiService.getDashboardContent( this.onlyNew, this.onlyOrders, this.page ).subscribe( x => {
			x.value.forEach( y => this.notifications.push( y ) );
			this.loading = false;
			this.moreAvailable = x.value.length >= 7;
		} );
	}
}