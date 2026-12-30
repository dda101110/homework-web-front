import { Injectable } from '@angular/core';
import { OrderDetailsModel, OrderDetailsService, MessageModel, PaymentInfoModel, OrderMessagesService, SendMessageModel, ApiResponse, PlagiarismCheckType, EditOrderModel, EditPromocodeModel, FileResponse, EtxtFileReportModel, ApiResponseOfBoolean } from '../../api-service/api-service';
import { BehaviorSubject, Observable } from 'rxjs';
import { EditOrderFieldEnum } from '../models/editorderfield.enum';
import * as FileSaver from 'file-saver';
import { HttpStatusCode } from '@angular/common/http';

@Injectable()
export class OrderDetailsClientService {
	private allPreviousMessagesLoaded : boolean = false;
	private orderId : number = 0;
	subjectOrderId = new BehaviorSubject( 0 );

	private orderModel : OrderDetailsModel = new OrderDetailsModel();
	subjectOrderModel = new BehaviorSubject( new OrderDetailsModel() );

	private paymentModel : PaymentInfoModel = new PaymentInfoModel();
	subjectPaymentModel = new BehaviorSubject( new PaymentInfoModel() );


	private chatMessages : MessageModel[] = [];
	subjectChatMessages = new BehaviorSubject( [] );

	private updateInProcess : boolean = false;
	subjectUpdateInProcess = new BehaviorSubject( false );

	constructor(
		private apiService : OrderDetailsService,
		private orderMessagesService : OrderMessagesService
	) {}

	setOrderId( id : number ) : void {
		this.chatMessages = [];
		this.subjectChatMessages.next( [] );
		this.allPreviousMessagesLoaded = false;

		this.orderId = id;
		this.subjectOrderId.next( this.orderId );
	}

	private setUpdateInProcess( val : boolean ) : void {
		this.updateInProcess = val;
		this.subjectUpdateInProcess.next( this.updateInProcess );
	}

	QueryOrderDetails( id : number ) : void {
		this.setUpdateInProcess( true );

		this.apiService.root( id ).subscribe( x => {
			this.orderModel = x;
			this.subjectOrderModel.next( this.orderModel );
			this.setUpdateInProcess( false );
		} );
	}

	//order details
	queryPaymentInfo( id : number ) : void {
		this.setUpdateInProcess( true );

		this.apiService.paymentInfo( id ).subscribe( x => {
			this.paymentModel = x;
			this.subjectPaymentModel.next( this.paymentModel );
			this.setUpdateInProcess( false );
		} );
	}

	getPlagiarismCheckTypeName( type : PlagiarismCheckType ) : string {
		switch( type )
		{
			case 1:
				return 'Антиплагиат';
			case 2:
				return 'Etxt';
			case 3:
				return 'Ап. Вуз';
			default:
				return 'не указана';
		}
	}

	getEditFormModel( field : number ) : EditOrderModel {
		const model : EditOrderModel = new EditOrderModel();

		if( this.updateInProcess )
			return null;
		
		switch( field )
		{
			case Number( EditOrderFieldEnum.Topic ):
				model.topic = this.orderModel.topic || '';
				return model;
			case Number( EditOrderFieldEnum.Date ):
				if( this.orderModel.receiveDate.indexOf( 'после оплаты' ) > 0 )
				{
					const tomorrow : Date = new Date();
					tomorrow.setDate( new Date().getDate() + 1 );
					model.date = tomorrow;
					return model;
				}
				else
				{
					const dateArray : string[] = this.orderModel.receiveDate.split( '.' );
					const day : number = Number( dateArray[0] );
					const month : number = Number( dateArray[1] ) - 1;
					const year : number = Number( dateArray[2] );

					model.date = new Date( year, month, day );
					return model;
				}
			case Number( EditOrderFieldEnum.Requirements ):
				model.requirements = this.orderModel.requirements || '';
				return model;
			case Number( EditOrderFieldEnum.Subject ):
				model.subject = this.orderModel.subject || '';
				return model;
			default:
				return model;
		}
	}

	submitOrderInfo( model : EditOrderModel ) : Observable<ApiResponse> {
		model.orderId = this.orderId;

		return this.apiService.editOrder( model );
	}

	submitPromocode( promo : string ) : Observable<ApiResponse> {
		const model : EditPromocodeModel = new EditPromocodeModel();
		model.code = promo;
		model.orderId = this.orderId;

		return this.apiService.editPromocode( model );
	}

	setAgreement( id : number, agreement : boolean ) : Observable<ApiResponseOfBoolean> {
		return this.apiService.agreement( id, agreement );
	}

	downloadFile( id : number ) : void {
		this.apiService.getFile( id ).subscribe( x => {
			this.processFileResponse( x );
		} );
	}

	private processFileResponse( fileResponse : FileResponse ) : void {
		if( fileResponse.status != HttpStatusCode.Ok )
			alert( 'Ошибка при загрузке файла' );

		let name : string;
		try{
			name = decodeURIComponent( fileResponse.fileName );
		}
		catch{
			name = unescape( fileResponse.fileName );
		}

		FileSaver.saveAs( fileResponse.data, name );
	}

	saveFileToAuthor( fileId : string ) : Observable<ApiResponse> {
		return this.apiService.saveFileToAuthor( fileId, this.orderId );
	}

	//messages
	queryChatMessages() : void {
		this.queryOldMessagesBase( this.orderMessagesService.orderMessages( this.orderId ) );
	}

	queryPreviousMessages() : void {
		const beforeId : number = this.chatMessages[0]?.id ?? 0;

		if( beforeId == 0 )
			return;

		this.queryOldMessagesBase( this.orderMessagesService.getBeforeMessages( this.orderId, beforeId ) );
	}

	queryNewChatMessages() : void {
		const afterId : number = this.chatMessages[this.chatMessages.length - 1]?.id ?? 0;

		if( afterId == 0 )
			return;

		this.orderMessagesService.getMessagesAfter( this.orderId, afterId ).subscribe( newMessages => {
			newMessages.forEach( x => this.chatMessages.push( x ) );
			this.subjectChatMessages.next( this.chatMessages );
		} );
	}

	private queryOldMessagesBase( query : Observable<MessageModel[]> ) : void {
		query.subscribe( x => {
			if( x.length == 0 )
			{
				this.allPreviousMessagesLoaded = true;
				return;
			}

			const loaded : MessageModel[] = x.sort( ( n1, n2 ) => n1.id - n2.id );
			this.chatMessages = loaded.concat( this.chatMessages );
			this.subjectChatMessages.next( this.chatMessages );
		} );
	}

	addMessage( message : MessageModel ) : void {
		this.chatMessages.push( message );
		this.subjectChatMessages.next( this.chatMessages );
	}

	deleteMessage( id : number ) : void {
		const index : number = this.chatMessages.findIndex( y => y.id == id );

		if( index >= 0 )
		{
			this.chatMessages.splice( index, 1 );
		}

		this.subjectChatMessages.next( this.chatMessages );
	}

	sendMessage( model ?: SendMessageModel | null | undefined ) : Observable<MessageModel> {
		model.orderId = this.orderId;

		return this.orderMessagesService.sendMessage( model );
	}

	setMessageAsRead( messageIds : number[] ) : Observable<number[]> {
		return this.orderMessagesService.setMessageAsRead( messageIds );
	}

	getEtxtReport( id : number ) : Observable<EtxtFileReportModel> {
		return this.apiService.getEtxtReport( id );
	}
}
