import { Component, ElementRef, HostListener, OnInit, ViewChild } from '@angular/core';
import { OrderCardModel, OrdersCountByState, OrdersService, OrderStateForCustomer } from '../../api-service/api-service';
import { FilterVisibilityService } from 'homework-shared';
import { ComponentData } from '../../../../homework-shared/src/lib/core/component-data.model';
import { BasePageComponent } from '../../core/content/page-template/base-page.component';
import { SvgLoading } from '../../svg/loading/loading.component';
import { OrderCardComponent } from '../order-card/order-card.component';
import { IsDesktopService } from '../../../../homework-shared/src/lib/core/services/is-desktop-service';
import { EmptyCardComponent } from '../empty-card/empty-card.component';
import { AppCacheService } from '../../app/services/app-cache-service';

@Component( {
	selector : 'orders',
	templateUrl : './orders.html',
	styleUrls : [
		'./orders.component.less',
		'../../components/tabs/tabs.less'
	],
	standalone : false
} )

export class OrdersComponent extends BasePageComponent implements OnInit {
	title = 'Заказы';

	tabOrderState : OrderStateForCustomer = OrderStateForCustomer.All;
	tabTotalOrdersCount : number;
	tabsInfo : OrdersCountByState[] = [];
	orderCash = {};
	loading : boolean = false;
	@ViewChild( 'pageTemplate', { read : ElementRef } ) elementView : ElementRef;
	moveTopVisible : boolean;
	isDesktop : boolean;
	isIosMobileApp : boolean;

	constructor( private ordersService : OrdersService,
		private isDesktopService : IsDesktopService,
		private filterService : FilterVisibilityService,
		private appCache : AppCacheService ) {
		super();
		this.getOrdersCount();

		this.isDesktopService.subjectIsDesktop.subscribe( x => {
			this.isDesktop = x;
		} );

		this.appCache.isIosMobileApp.subscribe( x => {
			this.isIosMobileApp = x;

			if( this.isIosMobileApp )
				this.title = 'Ваши обращения:';
		} );
	}

	ngOnInit() : void {
		this.fillOrdersData();
	}

	fillOrdersData() : void {
		this.loading = true;

		const key : string = this.tabOrderState.toString();

		if( Object.prototype.hasOwnProperty.call( this.orderCash, key ) ) {
			setTimeout( () => {
				this.showOrders( this.orderCash[key] );
			}, 0 );
		}
		else {
			this.updateColumns( [new ComponentData(
				SvgLoading
			)] );

			this.ordersService.getOrdersForCustomer( this.tabOrderState, 0 ).subscribe( x => {
				this.orderCash[ key ] = x.orders;
				this.showOrders( x.orders );
			} );
		}
	}

	showOrders( orders : OrderCardModel[], add : boolean = false ) : void {
		const ordersCards : ComponentData[] = orders.length > 0 ? this.createOrdersCards( orders ) : this.createEmptyCard();
		this.updateColumns( ordersCards, add );
		this.loading = false;
	}

	updateColumns( data : Array<ComponentData>, add : boolean = false ) : void {
		if( add ) {
			this.leftColumnBlocksForDesktop = this.leftColumnBlocksForDesktop.concat( data ); 
			this.blocksForMobile = this.blocksForMobile.concat( data );
		}
		else {
			if( this.pageTemplate ) {
				this.pageTemplate.clearPage();
			}
			this.leftColumnBlocksForDesktop = data;
			this.blocksForMobile = data;
		}
		setTimeout( () => {
			this.pageTemplate.initComponents( this.isDesktop );
		}, 0 );
	}

	createOrdersCards( orders : OrderCardModel[] ) : ComponentData[] {
		const orderCards : ComponentData[] = [];
		orders.forEach( x => {
			orderCards.push( new ComponentData( OrderCardComponent, x ) );
		} );
		return orderCards;
	}

	createEmptyCard() : ComponentData[] {
		return [new ComponentData( EmptyCardComponent )];
	}

	changeTab( state : OrdersCountByState ) : void {
		this.tabOrderState = state.orderStateForCustomer;
		this.tabTotalOrdersCount = state.ordersCount;
		this.fillOrdersData();
	}

	getStateDescription( stateForCustomer : OrderStateForCustomer ) : string {
		switch( stateForCustomer ) {
			case OrderStateForCustomer.All:
				return 'Все заказы';
			case OrderStateForCustomer.UnderConsideration:
				return 'На согласовании';
			case OrderStateForCustomer.WaitingForPayment:
				return 'Ожидает оплаты';
			case OrderStateForCustomer.InProgress:
				return 'В работе';
			case OrderStateForCustomer.InAdjustment:
				return 'Корректировки';
			case OrderStateForCustomer.Completed:
				return 'Завершенные';
			case OrderStateForCustomer.Archive:
				return 'Архив';
			default:
				throw new Error( 'invalidEnumArgumentException' );
		}
	}

	getId( stateForCustomer : OrderStateForCustomer ) : string {
		switch( stateForCustomer ) {
			case OrderStateForCustomer.All:
				return 'all';
			case OrderStateForCustomer.UnderConsideration:
				return 'under-consideration';
			case OrderStateForCustomer.WaitingForPayment:
				return 'waiting-for-payment';
			case OrderStateForCustomer.InProgress:
				return 'in-progress';
			case OrderStateForCustomer.InAdjustment:
				return 'in-adjustment';
			case OrderStateForCustomer.Completed:
				return 'completed';
			case OrderStateForCustomer.Archive:
				return 'archive';
			default:
				return '-1';
		}
	}

	getOrderStateById( hash : string ) : number {
		for( const stringState of Object.keys( OrderStateForCustomer ) ) {
			const state : number = Number( stringState );

			const id : string = this.getId( state );

			if( id == hash ) {
				return state;
			}
		}
		return null;
	}

	getOrdersCount() : void {
		this.ordersService.getOrdersCount()
			.subscribe( tabsInfo => {
				for( const tabInfo of tabsInfo )
				{
					this.tabsInfo.push( tabInfo );
				}

				const tabInfo : OrdersCountByState = this.tabsInfo[0];
				this.tabOrderState = tabInfo.orderStateForCustomer;
				this.tabTotalOrdersCount = tabInfo.ordersCount;

				if( this.filterService.hash )
				{
					const state : number = this.getOrderStateById( this.filterService.hash );

					if( state )
					{
						this.tabOrderState = state;
						this.fillOrdersData();
					}
				}
			} );
	}

	@HostListener( 'window:scroll', [] )
	onScroll() : void {
		this.updateMoveTopVisibility();

		if( this.loading ) {
			return;
		}

		if( window.innerHeight + window.scrollY <
			this.elementView.nativeElement.getBoundingClientRect().x +
			this.elementView.nativeElement.getBoundingClientRect().height
		) {
			return;
		}

		if( this.tabTotalOrdersCount <= this.leftColumnBlocksForDesktop.length ) {
			return;
		}

		const key : string = this.tabOrderState.toString();

		this.loading = true;

		this.ordersService.getOrdersForCustomer( this.tabOrderState, this.leftColumnBlocksForDesktop.length ).subscribe( x => {
			this.orderCash[ key ] = this.orderCash[ key ].concat( x.orders );
			this.showOrders( x.orders, true );
		} );
	}

	updateMoveTopVisibility() : void {
		const maxNormallScrollY : number = this.isDesktop ? window.innerHeight * 2 : window.innerHeight * 10;
		this.moveTopVisible = window.scrollY > maxNormallScrollY;
	}

	moveTop() : void {
		const scrollStep : number = -window.scrollY / 10,
			scrollInterval : NodeJS.Timeout = setInterval( function() {
				if( window.scrollY != 0 ) {
					window.scrollBy( 0, scrollStep );
				}
				else clearInterval( scrollInterval );
			}, 15 );
	}
}
