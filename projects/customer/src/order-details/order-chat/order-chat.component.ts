import { Component, ComponentRef, ElementRef, OnDestroy, OnInit, ViewChild, ViewContainerRef } from '@angular/core';
import { OrderDetailsClientService } from '../services/order-details.service';
import { SendMessageModel, MessageModel, MessageDirection, OrderDetailsModel } from '../../api-service/api-service';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { FormControl, FormGroup } from '@angular/forms';
import { Fileuploader, PreventDoubleSubmitEvent, Subscriber } from 'homework-shared';
import { DomHandler } from 'homework-shared';
import { SignalrService } from '../services/signalr.service';
import { GlobalEventService } from 'homework-shared';
import { UrlService } from '../../core/services/url-service';
import { OneSignalService } from '../../shared-services/one-signal-service';
import { IsDesktopService } from '../../../../homework-shared/src/lib/core/services/is-desktop-service';
import { DebouncerService } from '../../../../homework-shared/src/lib/core/services/debouncer.service';
import { AdjustmentsComponent } from '../../adjustments/root/adjustments.component';
import { AdjustmentsClientService } from '../../adjustments/service/adjustments-client-service';
import { AppCacheService } from '../../app/services/app-cache-service';

@Component( {
	selector : 'order-chat',
	templateUrl : './order-chat.html',
	styleUrls : ['./order-chat.component.less'],
	providers : [ DomHandler, DebouncerService ],
	standalone : false
} )
export class OrderChatComponent implements OnInit, OnDestroy {
	private messageReadTimeout : number = 2000;

	messages : MessageModel[] = [];
	isDesktop : boolean = false;
	orderId : number;
	orderNumber : number;
	messageSubmitVisible : boolean;
	debt : number;

	pushEnabled : boolean;
	domMessages : HTMLCollection[];
	messagesLoading : boolean = true;

	sendMessageForm : FormGroup;
	chatDisabled : boolean;

	isIosMobileApp : boolean;

	private routeSub : Subscription;
	private isDesktopSub : Subscription;

	@ViewChild( 'chatfiles' ) files : Fileuploader;
	@ViewChild( 'chatWrapper', { static : true } ) chatWrapper : ElementRef;
	@ViewChild( 'messagetext' ) messageInput : ElementRef;
	@ViewChild( 'adjustmentsPopupContainer', { read : ViewContainerRef } ) adjustmentsContainer;
	@ViewChild( 'submitButton' ) submitButton : ElementRef<HTMLElement>;

	private observer : MutationObserver;
	private scrollOnLoad : boolean = false;
	private prevHeightOnLoad : number = 0;
	private addedToBottomOnLoad : boolean = false;

	private chatMessagessSubscription$ : Subscription;
	private newMessageSubscription$ : Subscription;
	private deleteMessageSubscription$ : Subscription;
	lastUploadedFileRemovedSubscription : Subscriber;
	fileUploadCompletedSubscription : Subscriber;

	private orderDetails : OrderDetailsModel;

	constructor( private service : OrderDetailsClientService,
		private signalrService : SignalrService,
		private route : ActivatedRoute,
		private domHandler : DomHandler,
		private elementRef : ElementRef,
		private oneSignalService : OneSignalService,
		private adjustmentsService : AdjustmentsClientService,
		private eventService : GlobalEventService,
		private router : Router,
		private urlService : UrlService,
		private isDesktopService : IsDesktopService,
		private debouncerService : DebouncerService<number>,
		private appCache : AppCacheService ) {
		this.sendMessageForm = new FormGroup( {
			messagetext : new FormControl()
		} );

		if( this.urlService.hasQueryParam( 'insertFirstMessageText' ) ) {
			this.sendMessageForm.controls.messagetext.patchValue( 'Хочу продолжить общение здесь' );
		}
		
		this.appCache.isIosMobileApp.subscribe( x => this.isIosMobileApp = x );
	}

	ngOnInit() : void {
		this.routeSub = this.route.params.subscribe( params => {
			this.orderId = params['id'];

			this.isDesktopSub = this.isDesktopService.subjectIsDesktop.subscribe( isDesk => {
				if( isDesk && this.router.url.indexOf( '/chat/' ) == 0 )
				{
					this.router.navigate( ['orders/' + params['id']] );
					return;
				}
				else
				{
					this.isDesktop = isDesk;

					if( this.router.url.indexOf( '/chat/' ) == 0 )
					{
						this.service.setOrderId( params['id'] );
						this.service.queryPaymentInfo( this.orderId );
						this.service.QueryOrderDetails( this.orderId );
					}

					this.oneSignalService.isEnabledSubject.subscribe( x => {
						this.pushEnabled = x;
					} );

					this.fileUploadCompletedSubscription = this.eventService.subscribe( 'file-upload-completed', x => {
						if( x[0] !== 'order-chat-file-uploader' )
							return;

						this.messageSubmitVisible = true;
					} );

					this.lastUploadedFileRemovedSubscription = this.eventService.subscribe( 'last-uploaded-file-removed', x => {
						if( String( x ) !== 'order-chat-file-uploader' )
							return;

						if( this.files.uploadedFiles.length < 1 )
							this.messageSubmitVisible = false;
					} );

					this.chatMessagessSubscription$ = this.service.subjectChatMessages.subscribe( x => {
						this.scrollOnLoad = this.messages.length === 0;
						this.prevHeightOnLoad = this.chatWrapper.nativeElement.scrollHeight;
						this.addedToBottomOnLoad = this.messages.length > 0 && x.length > 0 && this.messages[0].id == x[0].id;

						this.messages = x;
						this.domMessages = this.elementRef.nativeElement.getElementsByClassName( 'v-order-chat-dialog__message' );

						const observerOptions : object = { attributes : true, childList : true, subtree : true };
						this.observer = new MutationObserver( () => {
							if( this.scrollOnLoad )
							{
								this.scrollToBottom();
							}
							else if( !this.addedToBottomOnLoad )
							{
								this.scrollOnUpdate();
							}
						} );
						this.observer.observe( this.chatWrapper.nativeElement, observerOptions );

						this.messagesLoading = false;

						this.setAsRead();
					} );

					this.initLoadNewMessages();
					this.initDeleteMessages();

					this.fillMessages();

					this.service.subjectOrderModel.subscribe( x => {
						this.orderNumber = x.number;
						this.orderDetails = x;

						if( x.chatEnabled )
						{
							this.sendMessageForm.enable();
							this.chatDisabled = false;
						}
						else
						{
							this.sendMessageForm.disable();
							this.chatDisabled = true;
						}
					} );

					this.service.subjectPaymentModel.subscribe( x => {
						this.debt = x.debt;
						this.signalrService.startConnection( this.orderId );
					} );
				}
			} );
		} );
	}

	scrollOnUpdate() : void {
		this.observer.disconnect();
		this.scrollTo( this.chatWrapper.nativeElement.scrollHeight - this.prevHeightOnLoad );
	}

	ngOnDestroy() : void {
		this.routeSub.unsubscribe();

		if( this.fileUploadCompletedSubscription )
			this.eventService.unsubscribe( this.fileUploadCompletedSubscription );

		if( this.lastUploadedFileRemovedSubscription )
			this.eventService.unsubscribe( this.lastUploadedFileRemovedSubscription );

		if( this.signalrService.connectionEstablished() )
			this.signalrService.disconect();

		if( this.newMessageSubscription$ )
			this.newMessageSubscription$.unsubscribe();

		if( this.deleteMessageSubscription$ )
			this.deleteMessageSubscription$.unsubscribe();

		if( this.chatMessagessSubscription$ )
			this.chatMessagessSubscription$.unsubscribe();

		if( this.isDesktopSub )
			this.isDesktopSub.unsubscribe();
	}

	fillMessages() : void {
		this.service.queryChatMessages();
	}

	setAsRead() : void {
		if( document.hidden
			|| this.messages.length == 0 )
			return;

		this.debouncerService.start( x => {
			this.service.setMessageAsRead( x ).subscribe( y => {
				y.forEach( result => {
					this.messages.find( message => message.id == result ).isRead = true;
				} );
			} );
		}, this.messageReadTimeout );

		for( let i : number = 0; i < this.domMessages.length; i++ )
		{
			// eslint-disable-next-line @typescript-eslint/no-explicit-any
			const message : MessageModel = this.messages.find( x => x.id == ( this.domMessages[i] as unknown as any ).id );
			if( message == null )
				continue;

			if( message.isRead || message.direction != Number( MessageDirection.FromEmployee ) )
				continue;
			
			if( this.domHandler.isVisibleOnViewport( this.domMessages[i] ) )
			{
				this.debouncerService.append( message.id );
			}
		}
	}

	onScroll() : void {
		this.setAsRead();
		this.tryLoadPreviousMessages();
	}

	tryLoadPreviousMessages() : void {
		if( this.messagesLoading )
			return;

		if( !this.domMessages || this.domMessages.length === 0 )
			return;

		if( !this.domHandler.isVisibleOnViewport( this.domMessages[0] ) )
			return;

		this.messagesLoading = true;
		
		this.service.queryPreviousMessages();
	}

	onMessageInput() : void {
		this.messageInput.nativeElement.parentNode.dataset.replicatedValue = this.messageInput.nativeElement.value;

		this.messageSubmitVisible = this.messageInput.nativeElement.value.length > 0 || this.files.uploadedFiles.length > 0;
	}

	messageSubmitByEnterKey() : void {
		if( this.isDesktop )
			this.submitButton.nativeElement.click();
	}

	sendMessage( $event : PreventDoubleSubmitEvent ) : void {
		if( this.chatDisabled == true )
			return;
		
		const model : SendMessageModel = new SendMessageModel();

		model.text = this.sendMessageForm.value['messagetext'];

		model.filesTempIds = [];

		for( const file of this.files.uploadedFiles )
		{
			model.filesTempIds.push( file.tempId );
		}

		if( model.text == null && model.filesTempIds.length == 0 )
			return;

		this.sendMessageForm.disable();

		this.service.sendMessage( model ).subscribe( x => {
			$event.enableSubmit();
			if( x )
			{
				this.files.reset();
				this.sendMessageForm.controls.messagetext.setValue( '' );
				this.sendMessageForm.controls.messagetext.enable();
				this.onMessageInput();

				this.service.addMessage( x );
				this.scrollToBottom();
				this.signalrService.sendMessageInvoke( x.id );
			}
			else
			{
				this.sendMessageForm.enable();
			}
		} );
	}

	changeTab() : void {
		this.router.navigate( [ 'orders', this.orderId ] );
	}

	pushOptionToggle() : void {		
		if( this.pushEnabled )
			return;

		this.oneSignalService.subscribe();
	}

	downloadFile( fileId : number ) : void {
		this.service.downloadFile( fileId );
	}

	initLoadNewMessages() : void {
		this.signalrService.refresh();

		this.newMessageSubscription$ = this.signalrService.subjectNewMessage.subscribe( x => {
			const scrollInterval : NodeJS.Timeout = setInterval( () => {
				if( this.messagesLoading )
					return;

				this.tryAppendNewMessage( x );
				clearInterval( scrollInterval );
			}, 1000 );
		} );
	}

	private tryAppendNewMessage( message : MessageModel ) : void {
		if( !message )
			return;

		const loaded : MessageModel = this.messages.find( y => y.id == message.id );

		if( loaded )
		{
			loaded.text = message.text;
			return;
		}

		this.service.addMessage( message );
		this.scrollToBottom();
	}

	initDeleteMessages() : void {
		this.deleteMessageSubscription$ = this.signalrService.subjectDeletedMessage.subscribe( x => {
			if( x === 0 )
				return;

			this.service.deleteMessage( x );
		} );
	}

	scrollToBottom() : void {
		setTimeout( () => {
			this.chatWrapper.nativeElement.scrollTop = this.chatWrapper.nativeElement.scrollHeight;
		} );
	}

	scrollTo( height : number ) : void {
		setTimeout( () => {
			this.chatWrapper.nativeElement.scrollTop = height;
		} );
	}


	moveToOrder() : void {
		this.router.navigate( ['orders/' + this.orderId] );
	}

	showAdjustmentsPopup( isQuestion : boolean ) : void {
		this.adjustmentsService.changeStep( 1 );
		this.adjustmentsContainer.clear();

		const adjustmentsComponentRef : ComponentRef<AdjustmentsComponent> = this.adjustmentsContainer.createComponent( AdjustmentsComponent );
		adjustmentsComponentRef.instance.displayPopup = true;

		if( this.orderDetails.showOnlyAdjustmentsQuestion )
		{
			adjustmentsComponentRef.instance.disableAdjustments();
			return;
		}

		if( !isQuestion )
			adjustmentsComponentRef.instance.moveToAdjustments();
	}
}
