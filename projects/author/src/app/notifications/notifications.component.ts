import { Component, OnInit } from '@angular/core';
import { ApiResponseStatus, DashboardService, EventModel } from '../../api-service/api-service';
import { DashboardContentService } from '../../dashboard/services/dashboard-content.service';
import { animate, state, style, transition, trigger } from '@angular/animations';
import { GlobalEventService } from 'homework-shared';
import { Router } from '@angular/router';

@Component( {
	selector : 'notifications-widget',
	templateUrl : './notifications.html',
	styleUrls : ['./notifications.component.less'],
	animations : [
		trigger( 'inOutAnimation', [
			state( 'in', style( { opacity : 1 } ) ),
			transition( ':enter', [ style( { opacity : '0' } ), animate( '.5s ease-out', style( { opacity : '1' } ) ) ] ),
			transition( ':leave', [ style( { opacity : '1' } ), animate( '.5s ease-out', style( { opacity : '0' } ) ) ] ),
		] ),
	],
	standalone : false
} )

export class NotificationsComponent implements OnInit {
	notifications : EventModel[] = [];

	constructor( private apiService : DashboardService,
		private eventService : GlobalEventService,
		private router : Router,
		private dashboardContentService : DashboardContentService ) {
	}

	ngOnInit() : void {
		this.apiService.getNotifications().subscribe( x => {
			this.notifications = x.value;
		} );
	}

	getGroupName( val : number ) : string {
		return this.dashboardContentService.getEventGroupName( val );
	}

	setIsRead( index : number ) : void {
		const notification : EventModel = this.notifications[ index ];
		notification.isRead = true;

		this.apiService.readEvent( notification.id ).subscribe( x => {
			if( x.status != ApiResponseStatus.Ok )
			{
				notification.isRead = false;
				return;
			}

			this.notifications.splice( index, 1 );

			this.eventService.trigger( 'decrease-notifications-count' );

			this.apiService.getNotifications( true ).subscribe( y => {
				if( y.value.length === 0 )
					return;

				this.notifications.push( y.value[0] );
			} );
		} );
	}

	hide() : void {
		this.router.navigate( ['/'] );
		setTimeout( () => {
			this.eventService.trigger( 'hide-notifications' );
		}, 200 );
	}
}
