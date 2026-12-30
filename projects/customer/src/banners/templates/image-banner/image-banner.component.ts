import { Component, ComponentRef, Input, ViewChild, ViewContainerRef } from '@angular/core';
import { Router } from '@angular/router';
import { BannerModel } from '../../../api-service/api-service';
import { HomeworkPopupComponent } from '../../homework-popup/homework-popup.component';

@Component( {
	selector : 'image-banner',
	templateUrl : './image-banner.html',
	styleUrls : ['./image-banner.component.less'],
	standalone : false
} )
export class ImageBannerComponent {

	@Input() Model : BannerModel;
	@Input() RootCss : string;

	constructor( private router : Router ) { }

	@ViewChild( 'bonusContainer', { read : ViewContainerRef } ) container;
	componentRef : ComponentRef<HomeworkPopupComponent>;

	onClick() : boolean {
		if( this.Model.controlLink == 'open-hw-popup' ) {
			this.showHomeworkPopup();
			return false;
		}

		if( this.Model.controlLink &&
			this.Model.controlLink.startsWith( 'http' ) ) {
			window.location.href = this.Model.controlLink;
		}
		else {
			this.router.navigateByUrl( this.Model.controlLink );
		}
		return false;
	}

	showHomeworkPopup() : void {
		if( this.componentRef == null ) {
			this.componentRef = this.container.createComponent( HomeworkPopupComponent );
		}
		this.componentRef.instance.displayPopup = true;
	}
}
