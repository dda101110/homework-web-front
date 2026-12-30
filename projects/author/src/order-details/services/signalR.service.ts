import { Injectable } from '@angular/core';
import { MessageModel, MessagesService } from '../../api-service/api-service';
import { BehaviorSubject } from 'rxjs';
import { Location } from '@angular/common';

@Injectable()
export class SignalrService {
	private connection : SignalR.Hub.Connection;
	private proxy : SignalR.Hub.Proxy;
	private orderId : number;
	private orderAuthorId : number;

	private newMessage : MessageModel = null;
	subjectNewMessage = new BehaviorSubject( null );

	private deletedMessage : number = 0;
	subjectDeletedMessage = new BehaviorSubject( 0 );

	constructor( private orderMessagesService : MessagesService,
		private location : Location ) {
		this.refresh();
	}

	connectionEstablished() : boolean {
		return this.connection && this.connection.state == jQuery.signalR.connectionState.connected;
	}

	refresh() : void {
		this.newMessage = null;
		this.subjectNewMessage.next( null );

		this.deletedMessage = null;
		this.subjectDeletedMessage.next( null );
	}

	public startConnection( orderId : number, orderAuthorId : number ) : void {
		this.orderId = orderId;
		this.orderAuthorId = orderAuthorId;

		const route : string = this.location.path();
		const url : string = window.location.href;

		const host : string = url.split( route )[0];

		jQuery.support.cors = true;
		this.connection = jQuery.hubConnection( host + '/api/signalr-orders/' );

		this.proxy = this.connection.createHubProxy( 'authorChatHub' );

		this.connection.reconnected( () => {
			this.executeSignalRMethod( 'connect', this.orderAuthorId );
			this.listenSignalRMethod( 'addMessage', this.addMessageCallback );
			this.listenSignalRMethod( 'updateMessage', this.addMessageCallback );
			this.listenSignalRMethod( 'deleteMessage', this.deleteMessageCallback );
		} );

		
		
		this.connection.logging = true;

		this.connection.error( x => console.log( x.message ) );

		this.start();
	}

	private start() : void {
		this.connection.start().done( () => {
			this.executeSignalRMethod( 'connect', this.orderAuthorId );
			this.listenSignalRMethod( 'addMessage', this.addMessageCallback );
			this.listenSignalRMethod( 'updateMessage', this.addMessageCallback );
			this.listenSignalRMethod( 'deleteMessage', this.deleteMessageCallback );
		} );
	}

	private addMessageCallback = ( x : number ) : void => {
		this.orderMessagesService.getNewMessage( x, this.orderId ).subscribe( y => {
			this.newMessage = y.value;
			this.subjectNewMessage.next( this.newMessage );
		} );
	};

	private deleteMessageCallback = ( x : number ) : void => {
		this.deletedMessage = x;
		this.subjectDeletedMessage.next( this.deletedMessage );
	};

	public sendMessageInvoke( id : number ) : void {
		this.executeSignalRMethod( 'sendMessage', this.orderId, id );
	}

	private executeSignalRMethod( functionName : string, id : number, param : number = 0 ) : void {
		if( this.connection.state === jQuery.signalR.connectionState.connecting ||
			this.connection.state === jQuery.signalR.connectionState.reconnecting ||
			this.connection.state === jQuery.signalR.connectionState.disconnected )
		{
			setTimeout( function() {
				this.executeSignalRMethod( functionName, param );
			}.bind( this ), 1500 );
		} else
		{
			if( param > 0 )
				this.proxy.connection.proxies.authorchathub.invoke( functionName, param, id );
			else
				this.proxy.connection.proxies.authorchathub.invoke( functionName, id );
		}
	}

	private listenSignalRMethod( functionName : string, callback : ( x : number ) => void ) : void {
		this.proxy.connection.proxies.authorchathub.on( functionName, callback );
	}

	public disconect() : void {
		this.connection.stop();
	}
}