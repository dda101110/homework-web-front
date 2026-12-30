import { Component, Input } from '@angular/core';

@Component( {
    selector: 'order-processing-popup',
    templateUrl: './order-processing-popup.html',
    styleUrls: ['./order-processing-popup.less'],
    standalone: false
} )

export class OrderProcessingPopupComponent {
	@Input() displayPopup : boolean = false;
}