import { Component, Input } from '@angular/core';
import { ApiResponseStatus, AuctionCardModel, AuctionService, AuctionTab } from '../../api-service/api-service';
import { AuctionFiltersService } from '../services/auction-filters.service';
import { PlacedBidModel } from '../../components/bid-editor/placed-bid.model';
import { environment } from '../../environments/environment';
import { animate, state, style, transition, trigger } from '@angular/animations';

@Component( {
	selector : 'auction-card',
	templateUrl : './auction-card.html',
	styleUrls : ['./auction-card.component.less'],
	animations : [
		trigger( 'inOutAnimation', [
			state( 'in', style( { opacity : 1 } ) ),
			transition( ':enter', [ style( { opacity : '0' } ), animate( '.5s ease-out', style( { opacity : '1' } ) ) ] ),
			transition( ':leave', [ style( { opacity : '1' } ), animate( '.5s ease-out', style( { opacity : '0' } ) ) ] ),
		] ),
	],
	standalone : false
} )

export class AuctionCardComponent {
	auctionTab = AuctionTab;

	@Input() Model : AuctionCardModel;

	hiddenChanged : boolean = false;
	favoriteChangeInProcess : boolean = false;

	constructor( private apiService : AuctionService,
		private clientService : AuctionFiltersService ) {
	}



	hide() : void {
		
		if( this.Model.favorite )
			return;

		this.hiddenChanged = true;

		this.apiService.toggleNotInterested( this.Model.orderId, this.Model.tab !== AuctionTab.NotInterested ).subscribe( x => {
			if( x.status !== ApiResponseStatus.Ok )
			{
				this.hiddenChanged = false;
				return;
			}

			this.clientService.toggleNotInterestedTabCount.next( this.Model.tab );
		}, () =>
		{
			this.hiddenChanged = false;
		} );
	}

	toggleFavorite() : void {
		const isNotInterestedTab : boolean = this.Model.tab === AuctionTab.NotInterested;

		if( isNotInterestedTab )
			return;

		if( this.favoriteChangeInProcess )
			return;

		this.favoriteChangeInProcess = true;
		this.Model.favorite = !this.Model.favorite;

		if( this.Model.tab === AuctionTab.Favorites )
			this.hiddenChanged = true;

		this.apiService.toggleFavorite( this.Model.orderId, this.Model.favorite ).subscribe( x => {
			this.favoriteChangeInProcess = false;

			if( x.status !== ApiResponseStatus.Ok )
			{
				this.hiddenChanged = false;
				return;
			}

			this.clientService.toggleFavoritesTabCount.next( this.Model.favorite );
		}, () =>
		{
			this.favoriteChangeInProcess = false;
			this.hiddenChanged = false;
		} );
	}

	bidChanged( $event : PlacedBidModel ) : void {
		if( !$event )
		{
			this.clientService.toggleBidMadeTabCount.next( false );
			this.hiddenChanged = true;
			return;
		}

		if( $event.orderId !== this.Model.orderId )
			return;

		this.clientService.moveToBidsTabCount.next( true );
		this.hiddenChanged = true;

		if( !$event.isOneClick )
			return;

		const url : string = environment.apiRoot + '/orders/' + this.Model.orderId;

		const a : HTMLAnchorElement = window.document.createElement( 'a' );
		a.target = '_blank';
		a.href = url;

		a.click();
	}
}