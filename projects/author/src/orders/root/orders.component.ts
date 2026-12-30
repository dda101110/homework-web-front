import { Component, ElementRef, HostListener, ViewChild } from '@angular/core';
import { FilterStatusType, OrderCardModel, OrdersCountByState, OrdersService, OrderStateForCustomer } from '../../api-service/api-service';
import { FilterVisibilityService, GlobalEventService, Subscriber, DomHandler } from 'homework-shared';
import { ComponentData } from '../../../../homework-shared/src/lib/core/component-data.model';
import { BasePageComponent } from '../../core/content/page-template/base-page.component';
import { SvgLoading } from '../../svg/loading/loading.component';
import { OrderCardComponent } from '../order-card/order-card.component';
import { IsDesktopService } from '../../../../homework-shared/src/lib/core/services/is-desktop-service';
import { EmptyCardComponent } from '../empty-card/empty-card.component';
import { CalendarWidgetComponent } from '../../calendar/calendar-widget/calendar-widget.component';
import { SearchComponent } from '../search/search.component';
import { PreLoaderComponent } from '../../components/pre-loader/pre-loader.component';

@Component( {
	selector : 'orders',
	templateUrl : './orders.html',
	styleUrls : [
		'../../shared/tabs.less',
		'./orders.component.less'
	],
	providers : [DomHandler],
	standalone : false
} )

export class OrdersComponent extends BasePageComponent {
	title = 'Заказы';

	tabOrderState : FilterStatusType = FilterStatusType.InProgress;
	tabTotalOrdersCount : number;
	tabsInfo : OrdersCountByState[] = [];
	orderCash = {};
	loading : boolean = false;
	@ViewChild( 'pageTemplate', { read : ElementRef } ) elementView : ElementRef;
	moveTopVisible : boolean;
	isDesktop : boolean;
	isIosMobileApp : boolean;
	searchText : string = null;
	textChangedSubscription : Subscriber;

	constructor( private ordersService : OrdersService,
		private isDesktopService : IsDesktopService,
		private filterService : FilterVisibilityService,
		private domHandler : DomHandler,
		private eventService : GlobalEventService ) {
		super();
		this.getOrdersCount();

		this.isDesktopService.subjectIsDesktop.subscribe( x => {
			this.isDesktop = x;
		} );
		
		this.rightColumnBlocksForDesktop = [
			new ComponentData( SearchComponent ),
			new ComponentData( CalendarWidgetComponent )
		];

		this.textChangedSubscription = this.eventService.subscribe( 'order-search-text-changed', x => {
			this.searchText = x as string;
			
			this.orderCash = {};
			this.fillOrdersData();
		} );
	}

	fillOrdersData() : void {
		this.loading = true;

		const key : string = this.tabOrderState.toString();

		if( Object.prototype.hasOwnProperty.call( this.orderCash, key )
			&& this.orderCash[ key ] != null ) {
			setTimeout( () => {
				this.showOrders( this.orderCash[key] );
			}, 0 );
		}
		else {
			this.updateColumns( [new ComponentData(
				SvgLoading
			)] );

			this.ordersService.getOrders( this.tabOrderState, 0, this.searchText ).subscribe( x => {
				const newKey : string = this.tabOrderState.toString();
				if( key != newKey )
					return;
				this.orderCash[ key ] = x.value.orders;
				this.showOrders( x.value.orders );
			} );
		}
	}

	showOrders( orders : OrderCardModel[], add : boolean = false ) : void {
		const ordersCards : ComponentData[] = this.createOrdersCards( orders );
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
				this.pageTemplate.clearPage( false );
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
		this.tabOrderState = state.orderState;
		this.tabTotalOrdersCount = state.ordersCount;
		this.fillOrdersData();
	}

	getStateDescription( status : FilterStatusType ) : string {
		switch( status ) {
			case FilterStatusType.InProgress: return 'В работе';
			case FilterStatusType.Overdue: return 'Просроченные';
			case FilterStatusType.Finished: return 'Завершенные';
			case FilterStatusType.InAjustment: return 'В корректировке';
			case FilterStatusType.InPreAssign: return 'Предзакреплены';
			case FilterStatusType.Expertise: return 'Экспертиза';
			case FilterStatusType.AwaitingInformation: return 'В ожидании';
			case FilterStatusType.Claim: return 'Претензии';
			default:
				throw new Error( 'invalidEnumArgumentException' );
		}
	}

	getId( status : FilterStatusType ) : string {
		switch( status ) {
			case FilterStatusType.InProgress: return 'in-progress';
			case FilterStatusType.Overdue: return 'overdue';
			case FilterStatusType.Finished: return 'finished';
			case FilterStatusType.InAjustment: return 'in-adjustment';
			case FilterStatusType.InPreAssign: return 'in-pre-assign';
			case FilterStatusType.Expertise: return 'expertise';
			case FilterStatusType.AwaitingInformation: return 'awaiting-information';
			case FilterStatusType.Claim: return 'claim';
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
				if( tabsInfo.value.length == 0 ) {
					this.updateColumns( this.createEmptyCard() );
					this.loading = false;
					return;
				}

				for( const tabInfo of tabsInfo.value )
				{
					this.tabsInfo.push( tabInfo );
				}

				const tabInfo : OrdersCountByState = this.tabsInfo[0];
				this.tabOrderState = tabInfo.orderState;
				this.tabTotalOrdersCount = tabInfo.ordersCount;

				if( this.filterService.hash )
				{
					const state : number = this.getOrderStateById( this.filterService.hash );

					if( state )
					{
						this.tabOrderState = state;
					}
				}

				this.fillOrdersData();
			} );
	}

	@HostListener( 'window:scroll', [] )
	onScroll() : void {
		this.updateMoveTopVisibility();

		if( this.loading ) {
			return;
		}

		const domElements : HTMLCollection[] = this.elementView.nativeElement.querySelectorAll( '.order-card' );

		if( domElements.length == 0 )
			return;

		const lastOrder : HTMLCollection = domElements[ domElements.length - 1 ];

		if( !this.domHandler.isVisibleOnViewport( lastOrder ) )
		{
			return;
		}

		if( this.tabTotalOrdersCount <= this.leftColumnBlocksForDesktop.length ) {
			return;
		}

		const key : string = this.tabOrderState.toString();

		this.loading = true;

		this.addLoading();

		this.ordersService.getOrders( this.tabOrderState, this.leftColumnBlocksForDesktop.length, this.searchText ).subscribe( x => {
			this.pageTemplate.remove( PreLoaderComponent );

			this.orderCash[ key ] = this.orderCash[ key ].concat( x.value.orders );
			this.showOrders( x.value.orders, true );
		} );
	}

	addLoading() : void {
		this.pageTemplate.leftColumnBlocksForDesktop = this.pageTemplate.leftColumnBlocksForDesktop.concat( [new ComponentData(
			PreLoaderComponent
		)] );
		this.pageTemplate.blocksForMobile = this.pageTemplate.blocksForMobile.concat( [new ComponentData(
			PreLoaderComponent
		)] );
		setTimeout( () => {
			this.pageTemplate.initComponents( this.isDesktop );
		}, 0 );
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

	ngOnDestroy() : void {
		this.eventService.unsubscribe( this.textChangedSubscription );
	}
}
