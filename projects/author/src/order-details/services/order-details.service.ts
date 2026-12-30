import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, ReplaySubject } from 'rxjs';
import { ApiResponseOfInt32Of, ApiResponseOfListOfMessageModel, ApiResponseOfMessageModel, ApiResponseStatus, AuctionCardModel, AuctionService, FileModel, FileResponse, MessageDirection, MessageModel, MessagesService, OrderDetailsModel, OrderDetailsService, SendMessageModel } from '../../api-service/api-service';
import { HttpStatusCode } from '@angular/common/http';
import * as FileSaver from 'file-saver';
import { AppCacheService } from '../../app/services/app-cache-service';

export class MessageViewModel {
	id! : number;
	direction! : MessageDirection;
	text ?: string | null;
	date ?: string | null;
	sender ?: string | null;
	isRead! : boolean;
	docFiles : FileModel[] = [];
	imageFiles : FileModel[] = [];
	visibleImageMaxCount : number = 3;
	constructor( message : MessageModel ) {
		this.id = message.id;
		this.direction = message.direction;
		this.text = message.text;
		this.date = message.date;
		this.sender = message.sender;
		this.isRead = message.isRead;

		for( const file of message.files ) {
			if( this.isImage( file.name ) ) {
				this.imageFiles.push( file );
			} else {
				this.docFiles.push( file );
			}
		}
	}

	private isImage( fileName : string ) : boolean {
		return fileName && fileName.match( /\.(jpg|jpeg|png|gif)$/i ) !== null;
	}

	isImageVisible( index : number ) : boolean {
		return index < this.visibleImageMaxCount;
	}

	showOtherNumber( i : number ) : boolean {
		return i == this.visibleImageMaxCount - 1
			&& this.imageFiles.length > this.visibleImageMaxCount;
	}
}


@Injectable()
export class OrderDetailsClientService {

	private get orderId() : number {
		return this.subjectOrderId.value;
	}
	
	subjectOrderId = new BehaviorSubject<number>( 0 );

	private chatMessages : MessageViewModel[] = [];
	subjectChatMessages = new BehaviorSubject<MessageViewModel[]>( [] );

	private orderModel : OrderDetailsModel;
	subjectOrderModel = new ReplaySubject<OrderDetailsModel>( 1 );

	subjectRelatedOrders = new BehaviorSubject<AuctionCardModel[]>( [] );

	constructor(
		private orderMessagesService : MessagesService,
		private auctionService : AuctionService,
		private orderDetailsService : OrderDetailsService,
		private appCacheService : AppCacheService
	) {}

	init( id : number ) : void {
		this.chatMessages = [];
		
		this.subjectChatMessages.next( [] );

		this.subjectOrderId.next( id );

		this.appCacheService.notificationsCountSubject.subscribe( () => {
			if( this.orderModel )
				this.updateOrderDetails();
			else
				this.getOrderDetails( id );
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

	//messages
	queryChatMessages() : void {
		this.chatMessages = [];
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
			newMessages.value.forEach( x => this.chatMessages.push( new MessageViewModel( x ) ) );
			this.subjectChatMessages.next( this.chatMessages );
		} );
	}

	private queryOldMessagesBase( query : Observable<ApiResponseOfListOfMessageModel> ) : void {
		query.subscribe( x => {
			if( x.value.length == 0 )
			{
				return;
			}

			const loaded : MessageModel[] = x.value.sort( ( n1, n2 ) => n1.id - n2.id );
			this.chatMessages = loaded
				.map( m => new MessageViewModel( m ) )
				.concat( this.chatMessages );
			this.subjectChatMessages.next( this.chatMessages );
		} );
	}

	addMessage( message : MessageViewModel ) : void {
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

	sendMessage( model ?: SendMessageModel | null | undefined ) : Observable<ApiResponseOfMessageModel> {
		model.orderId = this.orderId;

		return this.orderMessagesService.sendMessage( model );
	}

	setMessageAsRead( messageIds : number[] ) : Observable<ApiResponseOfInt32Of> {
		return this.orderMessagesService.setMessageAsRead( messageIds );
	}

	getOrderDetails( id : number ) : void {
		if( this.appCacheService.notificationsLoading )
			return;

		this.orderDetailsService.getOrderDetails( id, false ).subscribe( x => {
			this.orderModel = x.value;
			this.subjectOrderModel.next( x.value );
		} );
	}

	updateOrderDetails() : void {
		if( this.appCacheService.notificationsLoading )
			return;

		this.orderDetailsService.getOrderDetails( this.orderModel.id, true ).subscribe( x => {
			this.orderModel.orderAuthorId = x.value.orderAuthorId;
			this.orderModel.mainInfo.state = x.value.mainInfo.state;
			this.orderModel.mainInfo.stateDescription = x.value.mainInfo.stateDescription;
			this.orderModel.newMessagesCount = x.value.newMessagesCount;
			this.orderModel.fee = x.value.fee;
			this.orderModel.confirmJobModel = x.value.confirmJobModel;
			this.orderModel.preAssignId = x.value.preAssignId; 
			this.orderModel.mainInfo.deadlines = x.value.mainInfo.deadlines;
			this.orderModel.reminderText = x.value.reminderText;
			this.orderModel.managerModel = x.value.managerModel;
			this.orderModel.unapprovedBid = x.value.unapprovedBid;
			this.orderModel.bidEditor = x.value.bidEditor;
		} );
	}

	updateRelatedOrders() : void {
		this.auctionService.getRelatedOrders( this.orderId ).subscribe( x => {
			if( x.status != ApiResponseStatus.Ok )
				return;

			this.subjectRelatedOrders.next( x.value );
		} );
	}

	updateReminder() : void {
		this.orderDetailsService.updateReminder( this.orderId ).subscribe( x => {
			this.orderModel.reminderText = x.value;
		} );
	}

	updateFilesToCustomer() : void {
		let lastFileId : number = -1;

		for( const file of this.orderModel.filesFromAuthor.files ) {
			if( file.id > lastFileId )
				lastFileId = file.id;
		}

		this.orderDetailsService.getNewFiles( this.orderId, lastFileId ).subscribe( x => {
			this.orderModel.filesFromAuthor.files = this.orderModel.filesFromAuthor.files.concat( x.value );
		} );
	}

	updateMessageInfo() : void {
		this.orderDetailsService.getMessageInfo( this.orderId ).subscribe( x => {
			this.orderModel.newMessagesCount = x.value.newMessagesCount;
		} );
	}
}
