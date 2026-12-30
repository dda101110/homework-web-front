import { Component, ComponentRef, OnDestroy, ViewChild, ViewContainerRef } from '@angular/core';
import { InvitationType, PartnershipService } from '../../api-service/api-service';
import { AppCacheService } from '../../app/services/app-cache-service';
import { InvitePopupComponent } from '../invite-popup/invite-popup.component';
import { Subscription } from 'rxjs';

@Component( {
	selector : 'promocode',
	templateUrl : './promocode.html',
	styleUrls : ['./promocode.component.less'],
	standalone : false
} )
export class PromocodeComponent implements OnDestroy {
	promocode : string = '';
	link : string = '';

	@ViewChild( 'invitePopupContainer', { read : ViewContainerRef } ) container;
	componentRef : ComponentRef<InvitePopupComponent>;
	appCacheSubscibtion$ : Subscription;

	constructor( private service : PartnershipService,
		private appCache : AppCacheService ) {
	}

	ngOnInit() : void {
		this.service.getPromocode().subscribe( x => {
			this.promocode = x;

			this.appCacheSubscibtion$ = this.appCache.homeworkUrl.subscribe( homeworkUrl => {
				this.link = `${homeworkUrl}?promocode=${this.promocode}`;
			} );
		} );
	}

	ngOnDestroy() : void {
		this.appCacheSubscibtion$.unsubscribe();
	}

	copyPromocode() : void {
		if( navigator.clipboard )
			navigator.clipboard.writeText( this.promocode );
		else
			this.unsecuredCopyToClipboard( this.promocode );

		alert( 'Промокод скопирован' );
	}

	copyLink() : void {
		if( navigator.clipboard )
			navigator.clipboard.writeText( this.link );
		else
			this.unsecuredCopyToClipboard( this.link );

		alert( 'Ссылка скопирована' );
	}

	unsecuredCopyToClipboard( text : string ) : void {
		const textArea : HTMLTextAreaElement = document.createElement( 'textarea' );
		textArea.value = text;
		document.body.appendChild( textArea );
		textArea.focus();
		textArea.select();
		try
		{
			document.execCommand( 'copy' );
		} catch( err )
		{
			console.error( err );
		}
		document.body.removeChild( textArea );
	}

	shareTg() : void {
		const baseLink : string = 'https://telegram.me/share/url';

		const apiLink : string = baseLink + '?url=' + this.link + '&text=' + this.getSocialText();

		this.openSocialDialog( apiLink, InvitationType.Telegram );
	}

	shareWA() : void {
		const baseLink : string = 'https://wa.me/';

		const apiLink : string = baseLink + '?text=' + this.link;

		this.openSocialDialog( apiLink, InvitationType.Whatsapp );
	}

	shareVk() : void {
		const baseLink : string = 'https://vk.com/share.php';

		const apiLink : string = baseLink + '?url=' + this.link + '&title=' + this.getSocialText();

		this.openSocialDialog( apiLink, InvitationType.Vk );
	}

	shareOk() : void {
		const baseLink : string = 'https://connect.ok.ru/offer';

		const apiLink : string = baseLink + '?url=' + this.link + '&title=' + this.getSocialText();

		this.openSocialDialog( apiLink, InvitationType.Odnoklassniki );
	}

	getSocialText() : string {
		return this.promocode + ' - это мой персональный промокод на первый заказ в «Хоумворк», специально для тебя. Закажи написание диплома, курсовой, реферата или любой другой студенческой работы со скидкой 25%.\n' + this.link;
	}

	openSocialDialog( apiLink : string, type : InvitationType ) : void {
		this.service.inviteSocials( type );

		window.open( apiLink, '_blank' );
	}

	showInvitePopup( type : number ) : void {
		this.container.clear();
		this.componentRef = this.container.createComponent( InvitePopupComponent );
		this.componentRef.instance.displayPopup = true;
		this.componentRef.instance.type = type;
	}
}
