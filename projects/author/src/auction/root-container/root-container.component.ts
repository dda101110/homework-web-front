import { Component, ComponentRef, ElementRef, HostListener, OnInit, ViewChild, ViewContainerRef } from '@angular/core';
import { BasePageComponent } from '../../core/content/page-template/base-page.component';
import { IsDesktopService } from '../../../../homework-shared/src/lib/core/services/is-desktop-service';
import { AuctionCardModel, AuctionFilterModel, AuctionService, AuctionTabCount, AuctionTab, OrderStateForCustomer } from '../../api-service/api-service';
import { ComponentData } from '../../../../homework-shared/src/lib/core/component-data.model';
import { EmptyCardComponent } from '../empty-card/empty-card.component';
import { AuctionCardComponent } from '../auction-card/auction-card.component';
import { FilterVisibilityService, Subscriber, DomHandler } from 'homework-shared';
import { SvgLoading } from '../../svg/loading/loading.component';
import { AuctionFiltersComponent } from '../auction-filters/auction-filters.component';
import { AuctionFiltersService } from '../services/auction-filters.service';
import { AuctionFilterPopupComponent } from '../auction-filter-popup/auction-filter-popup.component';
import { SubjectFilteringTypeEnum } from '../models/subject-filtering-type.enum';
import { PreLoaderComponent } from '../../components/pre-loader/pre-loader.component';
import { filter } from 'rxjs/operators';
import { Observable } from 'rxjs';

@Component( {
	selector : 'auction-root',
	templateUrl : './root-container.html',
	styleUrls : [
		'../../shared/tabs.less',
		'./root-container.component.less'
	],
	providers : [DomHandler],
	standalone : false
} )

export class RootContainerComponent extends BasePageComponent implements OnInit {
	isDesktop : boolean;
	moveTopVisible : boolean;
	tabTotalOrdersCount : number;

	tabsInfo : AuctionTabCount[] = [];
	loading : boolean = true;
	orderCash = {};
	textChangedSubscription : Subscriber;
	searchText : string = null;

	filterModel : AuctionFilterModel = new AuctionFilterModel();

	ready$ = <T>( obs$ : Observable<T> ) : Observable<T> => obs$.pipe( filter( x => x !== null && this.tabsInfo.length !== 0 ) );

	@ViewChild( 'pageTemplate', { read : ElementRef } ) elementView : ElementRef;
	@ViewChild( 'mobilePopupContainer', { read : ViewContainerRef } ) mobilePopupContainer;
	filterComponentRef : ComponentRef<AuctionFilterPopupComponent>;

	constructor( private apiService : AuctionService,
		private isDesktopService : IsDesktopService,
		private domHandler : DomHandler,
		private visibilityService : FilterVisibilityService,
		private filtersService : AuctionFiltersService ) {
		super();
		this.isDesktopService.subjectIsDesktop.subscribe( x => {
			this.isDesktop = x;
		} );

		this.rightColumnBlocksForDesktop = [
			new ComponentData( AuctionFiltersComponent )
		];

		this.filterModel.page = 1;

		this.filtersService.filtersSubject.subscribe( x => {
			this.filterModel.subjects = x.subjects;
			this.filterModel.spotOnly = x.spotOnly;
			this.filterModel.searchText = x.searchText;
			this.filterModel.complexity = x.complexity;
			this.filterModel.subjectGroups = x.subjectGroups;
			this.filterModel.subjectDirections = x.subjectDirections;

			if( this.filterComponentRef )
				this.filterComponentRef.instance.displayPopup = false;

			this.getOrdersCount();
		} );

		this.filtersService.refreshAndInitFilterEmitter.subscribe( () => {
			this.loading = true;

			if( this.isDesktop || this.filterComponentRef )
			{
				this.filtersService.refreshFilterEmitter.next( true );
				return;
			}

			this.openFilters( false );

			this.filtersService.filtersLoaded.subscribe( () => {
				this.filtersService.refreshFilterEmitter.next( true );
			} );
		} );
	}
	ngOnInit() : void {
		this.filtersService.scrollTop.subscribe( () => {
			this.moveTop();
		} );

		this.ready$( this.filtersService.toggleFavoritesTabCount )
			.subscribe( x => this.change( AuctionTab.Favorites, x ? 1 : -1 ) );

		this.ready$( this.filtersService.toggleBidMadeTabCount )
			.subscribe( x => 
			{
				this.change( AuctionTab.InAuction, x ? -1 : 1 );
				this.change( AuctionTab.Bids, x ? 1 : -1 );
			} );

		this.ready$( this.filtersService.moveToBidsTabCount )
			.subscribe( () => {
				this.change( AuctionTab.Bids, 1 );
				this.change( AuctionTab.InAuction, -1 );
			} );

		this.ready$( this.filtersService.toggleNotInterestedTabCount )
			.subscribe( fromTab => 
			{
				if( fromTab !== AuctionTab.NotInterested ) 
				{
					this.change( AuctionTab.NotInterested, 1 );
					this.change( fromTab, -1 );
				} else 
				{
					this.change( AuctionTab.NotInterested, -1 );
					this.change( AuctionTab.InAuction, 1 );
				}
			} );
	}

	fillOrdersData() : void {
		this.loading = true;
		this.updateOrders();
	}

	updateOrders() : void {
		this.updateColumns( [new ComponentData(
			SvgLoading
		)] );
		const oldTab : string = this.filterModel.tab.toString();

		this.filterModel.page = 1;

		this.apiService.getAuctionCards( this.filterModel ).subscribe( x => {
			const tab : string = this.filterModel.tab.toString();
			if( tab != oldTab )
			{
				this.loading = false;
				return;
			}
			this.orderCash[ tab ] = x.value;
			this.showOrders( x.value );

			this.filtersService.filtersRefreshing = false;
		} );
	}

	showOrders( orders : AuctionCardModel[], add : boolean = false ) : void {
		const ordersCards : ComponentData[] = orders.length === 0 && !add ? this.createEmptyCard() : this.createOrdersCards( orders );
		this.updateColumns( ordersCards, add );
		this.loading = false;
	}

	updateColumns( data : Array<ComponentData>, add : boolean = false ) : void {
		if( add )
		{
			this.leftColumnBlocksForDesktop = this.leftColumnBlocksForDesktop.concat( data );
			this.blocksForMobile = this.blocksForMobile.concat( data );
		}
		else
		{
			if( this.pageTemplate )
			{
				this.pageTemplate.clearPage( false );
			}
			this.leftColumnBlocksForDesktop = data;
			this.blocksForMobile = data;
		}

		setTimeout( () => {
			this.pageTemplate.initComponents( this.isDesktop );
		}, 0 );
	}

	createOrdersCards( orders : AuctionCardModel[] ) : ComponentData[] {
		const orderCards : ComponentData[] = [];
		orders.forEach( x => {
			orderCards.push( new ComponentData( AuctionCardComponent, x ) );
		} );

		if( this.filtersService.isCustomFilter()
			&& this.tabTotalOrdersCount <= this.leftColumnBlocksForDesktop.filter( x => x.ComponentType.name !== 'SvgLoading' ).length + orderCards.length
			&& this.filterModel.tab === AuctionTab.InAuction )
		{
			orderCards.push( new ComponentData( EmptyCardComponent, false ) );
		}

		return orderCards;
	}

	createEmptyCard() : ComponentData[] {
		return [new ComponentData( EmptyCardComponent, true )];
	}

	changeTab( state : AuctionTabCount ) : void {
		this.filterModel.tab = state.tab;
		this.tabTotalOrdersCount = state.count;
		this.fillOrdersData();

		this.filtersService.activeTabSubject.next( state.tab );
	}

	getStateDescription( status : AuctionTab ) : string {
		switch( status )
		{
			case AuctionTab.InAuction: return 'Новые заказы';
			case AuctionTab.Bids: return 'Мои ставки';
			case AuctionTab.Favorites: return 'Избранное';
			case AuctionTab.Expertise: return 'Экспертиза';
			case AuctionTab.NotInterested: return 'Неинтересно';
			default:
				throw new Error( 'invalidEnumArgumentException: ' + status );
		}
	}

	getId( status : AuctionTab ) : string {
		switch( status )
		{
			case AuctionTab.InAuction: return 'all';
			case AuctionTab.Bids: return 'bids';
			case AuctionTab.Favorites: return 'favorites';
			case AuctionTab.NotInterested: return 'not-interested';
			default:
				return '-1';
		}
	}

	getOrderStateById( hash : string ) : number {
		for( const stringState of Object.keys( OrderStateForCustomer ) )
		{
			const state : number = Number( stringState );

			const id : string = this.getId( state );

			if( id == hash )
			{
				return state;
			}
		}
		return null;
	}

	getOrdersCount() : void {
		this.loading = true;
		this.filtersService.filtersRefreshing = true;

		if( this.filtersService.subjectsFilteringType == SubjectFilteringTypeEnum.bySubject && !this.filterModel.subjects )
			this.filterModel.subjects = [];

		if( this.filtersService.subjectsFilteringType == SubjectFilteringTypeEnum.byGroup && !this.filterModel.subjectGroups )
			this.filterModel.subjectGroups = [];

		if( this.filtersService.subjectsFilteringType == SubjectFilteringTypeEnum.byDirection && !this.filterModel.subjectDirections )
			this.filterModel.subjectDirections = [];

		this.apiService.getTabs( this.filterModel )
			.subscribe( tabsInfo => {
				this.tabsInfo = tabsInfo.value;

				const tabInfo : AuctionTabCount = this.tabsInfo[ 0 ];
				this.filterModel.tab = tabInfo.tab;
				this.tabTotalOrdersCount = tabInfo.count;

				if( this.visibilityService.hash )
				{
					const state : number = this.getOrderStateById( this.visibilityService.hash );

					if( state )
					{
						this.filterModel.tab = state;
						this.tabTotalOrdersCount = this.tabsInfo.find( x => x.tab == state ).count;
					}
				}

				this.fillOrdersData();
				this.filtersService.activeTabSubject.next( this.filterModel.tab );
			} );
	}

	@HostListener( 'window:scroll', [] )
	onScroll() : void {
		this.updateMoveTopVisibility();

		if( this.loading )
		{
			return;
		}

		const domElements : HTMLCollection[] = this.elementView.nativeElement.querySelectorAll( '.auction-card' );

		if( domElements.length === 0 )
			return;

		const lastOrder : HTMLCollection = domElements[ domElements.length - 1 ];

		if( !this.domHandler.isVisibleOnViewport( lastOrder ) )
		{
			return;
		}

		if( this.tabTotalOrdersCount <= this.leftColumnBlocksForDesktop.length )
		{
			return;
		}

		const key : string = this.filterModel.tab.toString();

		this.loading = true;

		this.filterModel.page++;
		
		this.addLoading();

		this.apiService.getAuctionCards( this.filterModel ).subscribe( x => {
			this.pageTemplate.remove( PreLoaderComponent );

			this.orderCash[ key ] = this.orderCash[ key ].concat( x.value );
			this.showOrders( x.value, true );
		} );
	}

	addLoading() : void {
		this.pageTemplate.leftColumnBlocksForDesktop = this.pageTemplate.leftColumnBlocksForDesktop.concat( [new ComponentData(
			PreLoaderComponent
		)] );
		this.pageTemplate.blocksForMobile = this.pageTemplate.blocksForMobile.concat( [new ComponentData(
			PreLoaderComponent
		)] );

		this.pageTemplate.initComponents( this.isDesktop );
	}

	updateMoveTopVisibility() : void {
		const maxNormallScrollY : number = this.isDesktop ? window.innerHeight * 2 : window.innerHeight * 10;
		this.moveTopVisible = window.scrollY > maxNormallScrollY;
	}

	moveTop() : void {
		const scrollStep : number = -window.scrollY / 10,
			scrollInterval : NodeJS.Timeout = setInterval( function() {
				if( window.scrollY != 0 )
				{
					window.scrollBy( 0, scrollStep );
				}
				else clearInterval( scrollInterval );
			}, 15 );
	}

	openFilters( display : boolean ) : void {
		if( this.isDesktop )
			return;

		if( this.filterComponentRef )
		{
			this.filterComponentRef.instance.displayPopup = display;
		}
	
		this.mobilePopupContainer.clear();

		this.filterComponentRef = this.mobilePopupContainer.createComponent( AuctionFilterPopupComponent );

		this.filterComponentRef.instance.displayPopup = display;
	}

	private change( tab : AuctionTab, delta : number ) : void {
		const t : AuctionTabCount = this.tabsInfo.find( x => x.tab === tab );
		if( t ) t.count += delta;
	}
}
