import { Component, ElementRef, Input, ViewChild } from '@angular/core';

@Component( {
	selector : 'finances-popup',
	templateUrl : './finances-popup.html',
	styleUrls : ['./finances-popup.component.less'],
	standalone : false
} )
export class FinancesPopupComponent {
	@Input() displayPopup : boolean = false;
	@Input() amount : string = '0';

	headerTitle : string = 'Ваши финансы';
	subTitle : string = 'Вы можете оплатить часть заказа или вывести деньги на банковскую карту или телефон';
	isSubtitleRequired : boolean = false;

	@ViewChild( 'subject' ) subjectInput : ElementRef;

	openFinanceTab() : void {
		this.displayPopup = false;
	}
}
