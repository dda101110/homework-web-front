import { CommonModule, DatePipe, PathLocationStrategy, LocationStrategy } from '@angular/common';
import { Component, EventEmitter, Input, LOCALE_ID, NgModule, OnInit, Output } from '@angular/core';
import { ApiResponseStatus, AuctionService, BidEditorModel } from '../../api-service/api-service';
import { PlacedBidModel } from './placed-bid.model';
import { FormsModule } from '@angular/forms';
import { GlobalEventService, ButtonModule, DisappearingMessageComponentModule, PreventDoubleSubmitEvent, PreventDoubleSubmitModule } from 'homework-shared';
import { SvgModule } from '../../svg/svg.module';

@Component( {
	selector : 'bid-editor',
	templateUrl : './bid-editor.html',
	styleUrls : [ './bid-editor.component.less', '../../shared/input.less' ],
	standalone : false
} )

export class BidEditorComponent implements OnInit {
	@Input() model : BidEditorModel;
	@Input() orderId : number;
	@Output() onChange : EventEmitter<object> = new EventEmitter();

	amount : number;
	bidEdit : boolean = false;
	errorString : string;
	constructor( private apiService : AuctionService,
		private eventService : GlobalEventService ) {
	}

	ngOnInit() : void {
		this.amount = this.model.fixBid;

		if( this.model.currentBidAmount )
			this.amount = this.model.currentBidAmount;
	}

	toggleBidEditor( val : boolean ) : void {
		if( this.model.fixBidMade )
			return;

		this.bidEdit = val;
	}

	makeBidOneClick( $event : PreventDoubleSubmitEvent ) : void {
		this.apiService.oneClickBid( this.orderId ).subscribe( x => {
			$event.enableSubmit();

			if( x.status === ApiResponseStatus.Ok )
			{
				this.model.fixBidMade = true;

				this.bidMade( this.model.fixBid, true );
			}
		}, error =>
		{
			$event.enableSubmit();
			this.displayError( error.errorMessage );
		} );
	}

	makeBid( $event : PreventDoubleSubmitEvent ) : void {
		if( !this.bidEdit )
		{
			$event.enableSubmit();

			this.toggleBidEditor( true );
			return;
		}
		
		if( !( this.amount > 0 ) )
		{
			$event.enableSubmit();

			this.displayError( 'Введите сумму ставки' );
			return;
		}
		
		this.apiService.makeBid( this.orderId, this.amount ).subscribe( x => {
			$event.enableSubmit();

			if( x.status === ApiResponseStatus.Ok )
			{
				this.bidMade( this.amount, false );
			}
		}, error =>
		{
			$event.enableSubmit();
			this.displayError( error.errorMessage );
		} );
	}

	private bidMade( amount : number, isOneClick : boolean ) : void {
		this.bidEdit = false;
		this.toggleBidEditor( false );
		this.model.currentBidAmount = amount;

		const bid : PlacedBidModel = new PlacedBidModel();
		bid.orderId = this.orderId;
		bid.isOneClick = isOneClick;
		this.onChange.emit( bid );
	}

	cancelBid( $event : PreventDoubleSubmitEvent ) : void {
		this.apiService.cancelBid( this.orderId ).subscribe( x => {
			$event.enableSubmit();

			if( x.status !== ApiResponseStatus.Ok )
				return;

			this.model.fixBidMade = false;
			this.model.currentBidAmount = null;
			this.onChange.emit();
		}, () =>
		{
			$event.enableSubmit();
		} );
	}

	private displayError( error : string ) : void {
		this.errorString = error;

		this.eventService.trigger( 'auction-bid-failed' );
	}

	formatDate( val : Date ) : string {
		const datepipe : DatePipe = new DatePipe( 'ru-RU' );
		return datepipe.transform( val, 'dd MMMM' );
	}

	formatPrice( price : number ) : string {
		return new Intl.NumberFormat( 'fr-FR' ).format( price );
	}
}

@NgModule( {
	imports : [
		CommonModule,
		DisappearingMessageComponentModule,
		ButtonModule,
		PreventDoubleSubmitModule,
		FormsModule,
		SvgModule
	],
	exports : [BidEditorComponent],
	declarations : [BidEditorComponent],
	providers : [
		{ provide : LOCALE_ID, useValue : 'ru-RU' },
		{ provide : LocationStrategy, useClass : PathLocationStrategy },
		AuctionService
	]
} )

export class BidEditorModule {
}
