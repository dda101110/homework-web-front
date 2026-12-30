import { Injectable, ViewContainerRef } from '@angular/core';
import { UrlService } from '../../core/services/url-service';
import { PhonePopupComponent } from '../phone-popup/phone-popup.component';

@Injectable()
export class PhonePopupService {
	constructor( private urlService : UrlService ) { }

	openPhonePopup( phoneContainer : ViewContainerRef ) : void {
		if( !this.urlService.hasShowPhonePopup()
			&& !this.urlService.hasShowExpensiveBonusPopup()
			&& !this.urlService.hasShowCheapBonusPopup() )
			return;

		phoneContainer.clear();
		phoneContainer.createComponent( PhonePopupComponent );
	}
}
