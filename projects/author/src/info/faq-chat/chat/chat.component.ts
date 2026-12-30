import { Component, ElementRef, ViewChild } from '@angular/core';
import { FaqService, ChatMessageModel, NewChatMessageModel } from '../../../api-service/api-service';
import { PreventDoubleSubmitEvent } from 'homework-shared';
import { ActivatedRoute } from '@angular/router';

@Component( {
	selector : 'faq-chat',
	templateUrl : './chat.component.html',
	styleUrls : ['./chat.component.less'],
	standalone : false
} )
export class ChatComponent {
	messages : ChatMessageModel[];
	newMessage : string;
	chatId : number;
	errorMessage : string;
	@ViewChild( 'chatWrapper', { static : true } ) chatWrapper : ElementRef;
	@ViewChild( 'submitButton' ) submitButton : ElementRef<HTMLElement>;

	constructor(
		private apiFaqService : FaqService,
		private route : ActivatedRoute ) {

		const id : number = +this.route.snapshot.paramMap.get( 'id' );

		if( !Number.isSafeInteger( id ) ) {
			return;
		}

		this.chatId = id;

		this.apiFaqService.getChatMessages( this.chatId ).subscribe( x => {
			this.messages = x.value;
			this.scrollToBottom();
		} );
	}

	messageSubmitByEnterKey() : void {
		if( this.submitButton )
			this.submitButton.nativeElement.click();
	}

	sendMessage( $event : PreventDoubleSubmitEvent ) : void {
		if( this.newMessage.length > 4096 ) {
			this.errorMessage = 'Cообщение не может быть больше 4096 символов';
			$event.enableSubmit();
			return;
		}

		const model : NewChatMessageModel = new NewChatMessageModel();
		model.faqMessageId = this.chatId;
		model.text = this.newMessage;

		this.apiFaqService.saveChatMessage( model ).subscribe( x => {
			$event.enableSubmit();
			if( x.errorMessage ) {
				this.errorMessage = x.errorMessage;
				return;
			}
			this.messages.push( x.value );
			this.newMessage = null;
			this.scrollToBottom();
		} );
	}

	scrollToBottom() : void {
		setTimeout( () => {
			this.chatWrapper.nativeElement.scrollTop = this.chatWrapper.nativeElement.scrollHeight;
		} );
	}

}
