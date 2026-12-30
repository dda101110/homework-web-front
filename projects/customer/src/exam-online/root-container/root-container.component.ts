import { Component } from '@angular/core';
import { MobileSliderComponent } from '../../banners/mobile-slider/mobile-slider.component';
import { BasePageComponent } from '../../core/content/page-template/base-page.component';
import { GlobalEventService } from 'homework-shared';
import { OrderFormComponent } from '../order-form/order-form.component';
import { OrdersComponent } from '../orders/orders.component';
import { ExamOnlineComponent } from '../root/exam-online.component';
import { ComponentData } from '../../../../homework-shared/src/lib/core/component-data.model';


@Component( {
	templateUrl : './root-container.html',
	styleUrls : [ './root-container.less',
		'../../components/tabs/tabs.less' ],
	standalone : false
} )
export class ExamOnlinePage extends BasePageComponent {
	name = 'Создать заказ';
	
	constructor( private eventService : GlobalEventService ) {
		super();

		this.leftColumnBlocksForDesktop = [
			new ComponentData( ExamOnlineComponent ),
			new ComponentData( OrdersComponent )
		];
		
		this.topRightColumnBlocksForDesktop = [
			new ComponentData( OrderFormComponent )
		];

		this.blocksForMobile = [
			new ComponentData( ExamOnlineComponent ),
			new ComponentData( OrderFormComponent ),
			new ComponentData( MobileSliderComponent ),
			new ComponentData( OrdersComponent )
		];
	}
}
