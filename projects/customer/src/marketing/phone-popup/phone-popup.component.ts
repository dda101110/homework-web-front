import { Component, Input, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { MarketingService, PhonePopupPostModel } from '../../api-service/api-service';
import { UrlService } from '../../core/services/url-service';
import { PreventDoubleSubmitEvent } from '../../../../homework-shared/src/public-api';

@Component( {
	selector : 'phone-popup',
	templateUrl : './phone-popup.html',
	styleUrls : [ './phone-popup.component.less',
		'../../components/inputstyle/textinput/textinput.less',
		'../../components/popup/popup.less'
	],
	standalone : false
} )
export class PhonePopupComponent implements OnInit {
	@Input() displayPopup : boolean = false;
	form : FormGroup = new FormGroup( {
		phone : new FormControl( '' )
	} );

	couponAmount ?: number | null;

	errorMessage : string;

	constructor(
		private apiService : MarketingService,
		private urlService : UrlService	) { }

	ngOnInit() : void {
		this.apiService.getPhonePopupParams(
			this.urlService.hasShowPhonePopup(),
			this.urlService.hasShowCheapBonusPopup(),
			this.urlService.hasShowExpensiveBonusPopup() )
			.subscribe( model => {
				if( !model )
					return;
			
				this.couponAmount = model.couponAmount;
				this.displayPopup = true;
			} );
	}

	showError( errorMessage : string ) : void {
		this.errorMessage = errorMessage;
		setTimeout( () => {
			this.errorMessage = null;
		}, 5000 );
	}

	onSubmit( $event : PreventDoubleSubmitEvent ) : void {
		const formValues : PhonePopupPostModel = this.form.getRawValue();
		this.apiService.addPhone( formValues ).subscribe( x => {
			$event.enableSubmit();
			if( x.errorMessage ) {
				this.showError( x.errorMessage );
				return;
			}
			this.displayPopup = false;
		} );
	}
}
