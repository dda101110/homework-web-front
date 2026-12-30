import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild, ViewContainerRef } from '@angular/core';
import { Router } from '@angular/router';
import { GlobalEventService, Subscriber } from 'homework-shared';
import { IsDesktopService } from '../../../../homework-shared/src/lib/core/services/is-desktop-service';
import { AuthorStatus, DashboardService, HeaderModel, OrderDetailsService, RootService } from '../../api-service/api-service';
import { AppCacheService } from '../services/app-cache-service';
import { AuthService } from '../../core/services/auth.service';
import { CalendarClientService } from '../../calendar/services/calendar-service';
import { combineLatest } from 'rxjs';

@Component( {
	selector : 'header-comp',
	templateUrl : './header.html',
	styleUrls : [
		'../../shared/input.less',
		'./header.component.less'
	],
	standalone : false
} )

export class HeaderComponent implements OnInit, OnDestroy, AfterViewInit {
	isDesktop : boolean;
	showUserMenu : boolean;
	setHideNotificationsSubscription : Subscriber;
	setDecreaseCountSubscription : Subscriber;
	pageChangedSubscription : Subscriber;
	notificationsShown : boolean = false;
	menuVisible : boolean = true;
	notificationsCount : number = 0;

	headerModel : HeaderModel = new HeaderModel();
	setMenuVisibilitySubscription : Subscriber;
	searchVisible : boolean = false;
	oldSearchText : string;
	searchText : string;

	@ViewChild( 'calendarPopupContainer', { read : ViewContainerRef } ) popupContainer;
	@ViewChild( 'mobilePopupContainer', { read : ViewContainerRef } ) mobilePopupContainer;

	constructor(
		private router : Router,
		private isDesktopService : IsDesktopService,
		private eventService : GlobalEventService,
		private headerService : RootService,
		private apiService : DashboardService,
		private appCacheService : AppCacheService,
		private authService : AuthService,
		private calendarService : CalendarClientService,
		private apiOrderService : OrderDetailsService ) {
	}
	ngOnInit() : void {
		this.isDesktopService.subjectIsDesktop.subscribe( x => {
			this.isDesktop = x;
		} );

		// eslint-disable-next-line @typescript-eslint/typedef
		combineLatest( [ this.authService.isLogged, this.appCacheService.status ] ).subscribe( ( [ x, y ] ) =>{
			if( x && y != AuthorStatus.EnteredEmail ) {
				this.appCacheService.notificationsLoading = true;
				this.apiService.getNotificationsCount().subscribe( x => {
					this.notificationsCount = x.value.eventsCount;
					this.appCacheService.setNotificationsCountSubject( x.value );
				} );
			}
		} );

		this.headerService.getHeaderModel().subscribe( x => {
			this.headerModel = x.value;
			this.appCacheService.setSignoutUrl( x.value.signoutUrl );
			this.appCacheService.setHomeworkUrl( x.value.homeworkUrl );
		} );

		this.setMenuVisibilitySubscription = this.eventService.subscribe( 'hide-menu', () => {
			this.menuVisible = false;
		} );

		this.setHideNotificationsSubscription = this.eventService.subscribe( 'hide-notifications', () => {
			this.hideNotifications();
		} );

		this.setHideNotificationsSubscription = this.eventService.subscribe( 'decrease-notifications-count', () => {
			this.notificationsCount--;
		} );

		this.pageChangedSubscription =this.eventService.subscribe( 'page-changed', () => {
			this.searchVisible = false;
		} );
	}

	ngAfterViewInit() : void {
		this.calendarService.setPopupContainers( this.popupContainer, this.mobilePopupContainer );
	}

	ngOnDestroy() : void {
		this.eventService.unsubscribe( this.setHideNotificationsSubscription );
		this.eventService.unsubscribe( this.setDecreaseCountSubscription );
		this.eventService.unsubscribe( this.pageChangedSubscription );
		this.eventService.unsubscribe( this.setMenuVisibilitySubscription );
	}

	toggleInfo( val : boolean ) : void {
		this.showUserMenu = val;
	}

	userClick() : void {
		if( this.isDesktop )
		{
			this.router.navigate( ['/profile'] );
			return;
		}

		setTimeout( () => {
			this.showUserMenu = true;
		}, 100 );
	}

	showNotifications() : void {
		setTimeout( () => {
			this.notificationsShown = true;
		}, 100 );
	}

	hideNotifications() : void {
		this.notificationsShown = false;
	}

	onSearchChange() : void {
		if( this.oldSearchText == this.searchText ) {
			return;
		}
		this.oldSearchText = this.searchText;
		const id : number = +this.searchText;
		
		if( !Number.isSafeInteger( id ) )
			return;

		this.apiOrderService.orderIdByNumber( id ).subscribe( x => {
			this.router.navigateByUrl( '/', { skipLocationChange : true } ).then( () => {
				this.router.navigateByUrl( 'orders/' + x.value );
			} );
			this.searchVisible = false;
			this.oldSearchText = this.searchText = null;
		} );
	}

	toggleSearch() : void {
		this.searchVisible = !this.searchVisible;
	}

	getOrderText( count : number ) : string {
		if( [ 11, 12, 13, 14 ].includes( count ) )
			return 'заказов';
		else if( count % 10 == 1 )
			return 'заказ';
		else if( [ 2, 3, 4 ].includes( count % 10 ) )
			return 'заказа';
		else
			return 'заказов';
	}

	showCalendar() : void {
		this.calendarService.showPopup();
	}
}
