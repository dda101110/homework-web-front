import { CommonModule, PathLocationStrategy, LocationStrategy } from '@angular/common';
import { Component, ComponentRef, Input, LOCALE_ID, NgModule, ViewChild, ViewContainerRef } from '@angular/core';
import { ButtonModule, DisappearingMessageComponentModule, PreventDoubleSubmitModule } from 'homework-shared';
import { FormsModule } from '@angular/forms';
import { SvgModule } from '../../svg/svg.module';
import { OrderLabelExperimentEnum, OrderMainInfoModel, WorkTypeEnum } from '../../api-service/api-service';
import { environment } from '../../environments/environment';
import { HighLoyalLabelModule } from '../high-loyal-label/high-loyal-label.component';
import { DisserInfoPopupComponent, DisserInfoPopupModule } from '../disser-info-popup/disser-info-popup.component';
import { Router } from '@angular/router';

@Component( {
	selector : 'order-main-info',
	templateUrl : './order-main-info.component.html',
	styleUrls : ['./order-main-info.component.less'],
	standalone : false
} )
export class OrderMainInfoComponent {
	@Input() model : OrderMainInfoModel;
	@Input() orderId : number;
	@Input() showOrderNumber : boolean = true;
	@Input() hasFiles : boolean = false;

	@ViewChild( 'disserInfoPopupContainer', { read : ViewContainerRef } ) disserInfoPopupContainer;

	OrderLabelExperimentEnum = OrderLabelExperimentEnum;
	rootUrl : string = environment.apiRoot;

	constructor( private router : Router ) { }

	topicLink( event : MouseEvent, workType : WorkTypeEnum ) : void {
		const hasAuctionInUrl : boolean = this.router.url.includes( 'auction' );

		if( hasAuctionInUrl && workType == WorkTypeEnum.ThesisAuthorSearch ) {
			const link : HTMLAnchorElement = event.currentTarget as HTMLAnchorElement;
			const url : string = link.href;

			event.preventDefault();

			this.disserInfoPopupContainer.clear();

			const infoRef : ComponentRef<DisserInfoPopupComponent> = this.disserInfoPopupContainer.createComponent( DisserInfoPopupComponent );
			infoRef.instance.displayPopup = true;
			infoRef.instance.url = url;
		}
	}
}

@NgModule( {
	imports : [
		CommonModule,
		DisappearingMessageComponentModule,
		ButtonModule,
		PreventDoubleSubmitModule,
		FormsModule,
		SvgModule,
		HighLoyalLabelModule,
		DisserInfoPopupModule
	],
	exports : [OrderMainInfoComponent],
	declarations : [OrderMainInfoComponent],
	providers : [
		{ provide : LOCALE_ID, useValue : 'ru-RU' },
		{ provide : LocationStrategy, useClass : PathLocationStrategy }
	]
} )
export class OrderMainInfoModule {
}