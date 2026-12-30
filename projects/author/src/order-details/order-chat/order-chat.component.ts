import { Component, ComponentRef, ElementRef, Input, OnDestroy, OnInit, ViewChild, ViewContainerRef } from '@angular/core';
import { FileModel, MessageDirection, OrderDetailsModel, SendMessageModel, TempFileModel } from '../../api-service/api-service';
import { SignalrService } from '../services/signalR.service';
import { ActivatedRoute, Router } from '@angular/router';
import { DomHandler, Fileuploader, GlobalEventService, PreventDoubleSubmitEvent, Subscriber } from 'homework-shared';
import { IsDesktopService } from 'projects/homework-shared/src/lib/core/services/is-desktop-service';
import { DebouncerService } from 'projects/homework-shared/src/lib/core/services/debouncer.service';
import { FormControl, FormGroup } from '@angular/forms';
import { Subscription } from 'rxjs';
import { MessageViewModel, OrderDetailsClientService } from '../services/order-details.service';
import { OneSignalService } from '../services/one-signal.service';
import { FilePopupComponent } from '../file-popup/file-popup.component';
import { FilePreviewComponent } from '../../components/file-preview/file-preview.component';

@Component( {
	selector : 'order-chat',
	templateUrl : './order-chat.component.html',
	styleUrls : ['./order-chat.component.less'],
	providers : [ DomHandler, DebouncerService ],
	standalone : false
} )

export class OrderChatComponent implements OnInit, OnDestroy {

	private messageReadTimeout : number = 2000;
	
	@Input() displayPopup : boolean = false;
	
	@ViewChild( 'chatfiles' ) files : Fileuploader;
	@ViewChild( 'chatWrapper', { static : true } ) chatWrapper : ElementRef;
	@ViewChild( 'messagetext' ) messageInput : ElementRef;
	@ViewChild( 'submitButton' ) submitButton : ElementRef<HTMLElement>;
	@ViewChild( 'popupContainer', { read : ViewContainerRef } ) popupContainer;

	orderDetails : OrderDetailsModel;
	messages : MessageViewModel[] = [];
	isDesktop : boolean = false;
	sendMessageForm : FormGroup;
	orderId : number;
	orderNumber : number;
	messageSubmitVisible : boolean;
	domMessages : HTMLCollection[];
	messagesLoading : boolean = true;
	pushEnabled : boolean;

	errorMessage : string = null;

	private observer : MutationObserver;
	private scrollOnLoad : boolean = false;
	private ignoreObserable : boolean = false;
	private prevHeightOnLoad : number = 0;
	private addedToBottomOnLoad : boolean = false;

	private newMessageSubscribtion$ : Subscription;
	private routeSub : Subscription;
	private isDesktopSub : Subscription;
	private chatMessagessSubscription$ : Subscription;
	private deleteMessageSubscribtion$ : Subscription;
	private lastUploadedFileRemovedSubscription : Subscriber;
	private fileUploadCompletedSubscription : Subscriber;

	constructor( private service : OrderDetailsClientService,
		private signalrService : SignalrService,
		private oneSignalService : OneSignalService,
		private route : ActivatedRoute,
		private domHandler : DomHandler,
		private elementRef : ElementRef,
		private eventService : GlobalEventService,
		private router : Router,
		private isDesktopService : IsDesktopService,
		private debouncerService : DebouncerService<number> ) {
		this.sendMessageForm = new FormGroup( {
			messagetext : new FormControl()
		} );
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
						this.service.init( params['id'] );
					}

					this.oneSignalService.isEnabledSubject.subscribe( x => {
						this.pushEnabled = x;
					} );

					this.fileUploadCompletedSubscription = this.eventService.subscribe( 'file-upload-completed', x => {
						if( x[0] !== 'author-chat-file-uploader' )
							return;

						this.popupContainer.clear();

						const filePopupRef : ComponentRef<FilePopupComponent> = this.popupContainer.createComponent( FilePopupComponent );
						filePopupRef.instance.displayPopup = true;
						filePopupRef.instance.fileUploader = this.files;
						filePopupRef.instance.init( this.orderDetails );
						filePopupRef.instance.isChat = true;
					} );

					this.lastUploadedFileRemovedSubscription = this.eventService.subscribe( 'last-uploaded-file-removed', x => {
						if( String( x ) !== 'author-chat-file-uploader' )
							return;

						if( this.files.uploadedFiles.length < 1 )
							this.messageSubmitVisible = false;
					} );

					this.chatMessagessSubscription$ = this.service.subjectChatMessages.subscribe( x => {
						this.scrollOnLoad = this.messages.length === 0;
						this.prevHeightOnLoad = this.chatWrapper.nativeElement.scrollHeight;
						this.addedToBottomOnLoad = this.messages.length > 0 && x.length > 0 && this.messages[0].id == x[0].id;

						this.messages = x;
						this.domMessages = this.chatWrapper.nativeElement.getElementsByClassName( 'autor-order-message' );

						const observerOptions : object = { attributes : true, childList : true, subtree : true };
						this.observer = new MutationObserver( () => {
							if( this.ignoreObserable ) {								
								return;
							}
							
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

						setTimeout( () =>{
							this.setAsRead();
						}, 0 );
					} );

					this.initLoadNewMessages();
					this.initDeleteMessages();

					this.fillMessages();

					this.service.subjectOrderModel.subscribe( x => {
						this.orderNumber = x.mainInfo.number;
						this.orderDetails = x;
						this.signalrService.startConnection( this.orderDetails.id, this.orderDetails.orderAuthorId );
					} );
				}
			} );
		} );
	}

	initLoadNewMessages() : void {
		this.signalrService.refresh();

		this.newMessageSubscribtion$ = this.signalrService.subjectNewMessage.subscribe( x => {
			const scrollInterval : NodeJS.Timeout = setInterval( () => {
				if( this.messagesLoading )
					return;

				this.tryAppendNewMessage( x );
				clearInterval( scrollInterval );
			}, 1000 );
		} );
	}

	private tryAppendNewMessage( message : MessageViewModel ) : void {
		if( !message )
			return;

		const loaded : MessageViewModel = this.messages.find( y => y.id == message.id );

		if( loaded )
		{
			loaded.text = message.text;
		}
		else
		{
			this.service.addMessage( message );
			this.scrollToBottom();
		}
	}

	initDeleteMessages() : void {
		this.deleteMessageSubscribtion$ = this.signalrService.subjectDeletedMessage.subscribe( x => {
			if( x === 0 )
				return;

			this.service.deleteMessage( x );
		} );
	}

	fillMessages() : void {
		this.service.queryChatMessages();
	}

	closePopup() : void {
		this.displayPopup = false;
	}

	setAsRead() : void {
		if( document.hidden
			|| this.messages.length == 0 )
			return;
		
		this.debouncerService.start( x => {
			this.service.setMessageAsRead( x ).subscribe( y => {
				this.service.updateMessageInfo();
				y.value.forEach( result => {
					this.messages.find( message => message.id == result ).isRead = true;
				} );
			} );
		}, this.messageReadTimeout );

		for( let i : number = 0; i < this.domMessages.length; i++ )
		{
			// eslint-disable-next-line @typescript-eslint/no-explicit-any
			const message : MessageViewModel = this.messages.find( x => x.id == ( this.domMessages[i] as unknown as any ).id );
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
		
		const model : SendMessageModel = new SendMessageModel();

		model.text = this.sendMessageForm.value['messagetext'];

		model.tempFiles = [];

		for( const file of this.files.uploadedFiles )
		{
			const modelFile : TempFileModel = new TempFileModel();
			modelFile.tempId = file.tempId;
			modelFile.hidden = false;
			modelFile.isDownloadable = true;
			
			model.tempFiles.push( modelFile );
		}

		if( model.text == null && model.tempFiles.length == 0 )
			return;

		this.sendMessageForm.disable();

		this.service.sendMessage( model ).subscribe( x => {
			$event.enableSubmit();
			if( x )
			{
				if( x.errorMessage ) {
					this.errorMessage = x.errorMessage;
				}
				else
				{
					this.files.reset();
					this.sendMessageForm.controls.messagetext.setValue( '' );
					this.sendMessageForm.controls.messagetext.enable();
					this.onMessageInput();
	
					this.service.addMessage( new MessageViewModel( x.value ) );
					this.scrollToBottom();
					this.signalrService.sendMessageInvoke( x.value.id );
					this.eventService.trigger( 'update-order-files' );
				}
			}
			else
			{
				this.sendMessageForm.enable();
			}
		} );
	}

	pushOptionToggle() : void {		
		if( this.pushEnabled )
			return;

		this.oneSignalService.subscribe();
	}

	onScroll() : void {
		this.setAsRead();
		this.tryLoadPreviousMessages();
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

	scrollOnUpdate() : void {
		this.observer.disconnect();
		this.scrollTo( this.chatWrapper.nativeElement.scrollHeight - this.prevHeightOnLoad );
	}

	visibleChange( $event : boolean ) : void {
		if( !$event ) {
			this.debouncerService.run();
		}
	}

	showPreview( file : FileModel, message : MessageViewModel, index : number ) : void {
		if( index == message.visibleImageMaxCount - 1
			&& message.imageFiles.length > message.visibleImageMaxCount
		) {
			this.ignoreObserable = true;
			message.visibleImageMaxCount += 5;
			setTimeout( () => {
				this.ignoreObserable = false;
			}, 0 );
			return;
		}

		this.popupContainer.clear();

		const filePreviewPopup : ComponentRef<FilePreviewComponent> = this.popupContainer.createComponent( FilePreviewComponent );
		filePreviewPopup.instance.displayPopup = true;
		filePreviewPopup.instance.currentFileId = file.id;
		filePreviewPopup.instance.currentFileName = file.name;

		const fileIds : number[] = [];
		const fileNames : string[] = [];

		for( const orderFile of message.docFiles ) {
			fileIds.push( orderFile.id );
			fileNames.push( orderFile.name );
		}

		for( const orderFile of message.imageFiles ) {
			fileIds.push( orderFile.id );
			fileNames.push( orderFile.name );
		}

		filePreviewPopup.instance.fileIds = fileIds;
		filePreviewPopup.instance.fileNames = fileNames;
	}

	ngOnDestroy() : void {
		this.routeSub.unsubscribe();

		if( this.fileUploadCompletedSubscription )
			this.eventService.unsubscribe( this.fileUploadCompletedSubscription );

		if( this.lastUploadedFileRemovedSubscription )
			this.eventService.unsubscribe( this.lastUploadedFileRemovedSubscription );

		if( this.signalrService.connectionEstablished() )
			this.signalrService.disconect();

		if( this.newMessageSubscribtion$ )
			this.newMessageSubscribtion$.unsubscribe();

		if( this.deleteMessageSubscribtion$ )
			this.deleteMessageSubscribtion$.unsubscribe();

		if( this.chatMessagessSubscription$ )
			this.chatMessagessSubscription$.unsubscribe();

		if( this.isDesktopSub )
			this.isDesktopSub.unsubscribe();
	}
}
