import { Component, OnInit, ViewChild, ViewContainerRef } from '@angular/core';
import { Location } from '@angular/common';
import { Title } from '@angular/platform-browser';
import { ActivatedRoute, Router } from '@angular/router';
import { GlobalEventService } from 'homework-shared';
import { OrderCreationService, WorkTypeEnum } from '../../api-service/api-service';
import { CustomPage } from '../../core/custom-page.component';
import { PhonePopupService } from '../../marketing/services/phone-popup-service';
import { FirstStepComponent } from '../first-step/first-step.component';
import { AuthService } from '../../core/services/auth.service';
import { AppCacheService } from '../../app/services/app-cache-service';
import { Observable } from 'rxjs';
import { NavBarVisibilityService } from '../../app/nav-links/services/nav-bar-visibility-service';
import { IsDesktopService } from 'projects/homework-shared/src/lib/core/services/is-desktop-service';

@Component( {
	selector : 'order-creation',
	templateUrl : './order-creation.html',
	styleUrls : [ './order-creation.less',
		'../../components/inputstyle/textinput/textinput.less'
	],
	standalone : false
} )
export class OrderCreationComponent extends CustomPage implements OnInit {
	title = 'Создать заказ';
	@ViewChild( 'firstStep' ) firstStep : FirstStepComponent;
	@ViewChild( 'phonePopupContainer', { read : ViewContainerRef } ) phoneContainer;
	orderId : number;
	authenticatedByTicket : boolean = true;
	loginAndReturnToOrderUrl : string;
	isIosMobileApp : boolean;
	isDesktop : boolean;
	selectedWorkType ?: WorkTypeEnum;

	constructor(
		titleService : Title,
		private route : ActivatedRoute,
		private apiService : OrderCreationService,
		private nRouter : Router,
		private location : Location,
		private eventService : GlobalEventService,
		private phonePopupService : PhonePopupService,
		private authService : AuthService,
		private appCache : AppCacheService,
		private isDesktopService : IsDesktopService,
		private mobileNavBarVisibilityService : NavBarVisibilityService ) {
		super( titleService );
	}

	ngOnInit() : void {
		this.isDesktopService.subjectIsDesktop.subscribe( x => {
			this.isDesktop = x;

			if( !this.isDesktop )
				this.mobileNavBarVisibilityService.setVisibility( false );
		} );

		const routeWorkType : string = this.route.snapshot.queryParamMap.get( 'workType' );

		if( routeWorkType )
			this.selectedWorkType = +routeWorkType;
		else
			this.selectedWorkType = ( this.location.getState() as { selectedWorkType ?: number } )?.selectedWorkType;
		
		this.setIsIosDevice();

		const orderId : number = +this.route.snapshot.paramMap.get( 'id' );
		if( !Number.isSafeInteger( orderId ) )
		{
			this.nRouter.navigateByUrl( '/' );
		}

		this.orderId = orderId;

		this.apiService.getOrderSteps( orderId ? Number( orderId ) : null, this.selectedWorkType )
			.subscribe( orderStepsModel => {
				this.authenticatedByTicket = orderStepsModel.authenticatedByTicket;
				this.loginAndReturnToOrderUrl = orderStepsModel.loginAndReturnToOrderUrl;

				this.firstStep.init( orderStepsModel );

				if( this.authenticatedByTicket ) {
					this.eventService.trigger( 'set-menu-visibility', false );
					this.eventService.trigger( 'set-menu-navigation', false );
				}
			} );
	}

	ngAfterViewInit() : void {
		this.firstStep.submitSuccessfull.subscribe( () => {
			this.openOrder();
		} );

		this.phonePopupService.openPhonePopup( this.phoneContainer );
	}

	openOrder( queryParam : string = '' ) : void {
		if( this.authenticatedByTicket ) {
			window.location.href = this.loginAndReturnToOrderUrl;
			return;
		}

		this.nRouter.navigateByUrl( '/orders/' + this.orderId + ( queryParam ? ( '?' + queryParam ) : '' ) );
	}

	public showPanel() : void {
		if( !this.firstStep.form.valid ) {
			this.firstStep.form.markAllAsTouched();
			return;
		}

		this.nRouter.navigate( [], {
			queryParams : ( {} )
		} );
	}

	setIsIosDevice() : void {
		const loggedIn$ : Observable<boolean> = this.authService.isLogged;

		loggedIn$.subscribe( () => {
			this.appCache.isIosMobileApp.subscribe( isIosMobileApp => {
				this.isIosMobileApp = isIosMobileApp;
			} );
		} );
	}
}
