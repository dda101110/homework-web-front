import { Component } from '@angular/core';
import { BasePageComponent } from '../../../core/content/page-template/base-page.component';
import { ComponentData } from '../../../../../homework-shared/src/lib/core/component-data.model';
import { RecommendationsComponent } from '../recommendations/recommendations.component';
import { ExpertiseComponent } from '../expertise/expertise.component';
import { OfferComponent } from '../offer/offer.component';
import { ContactsComponent } from '../contacts/contacts.component';
import { CooperationTermsComponent } from '../cooperation-terms/cooperation-terms.component';
import { AskFormComponent } from '../../faq/ask-form/ask-form.component';
import { HandbookService } from '../../../api-service/api-service';
import { HandbookCacheService } from '../services/handbook-cache-service';


@Component( {
	templateUrl : './root-container.html',
	styleUrls : ['./../../../shared/tabs.less'],
	standalone : false
} )
export class FaqPage extends BasePageComponent {
	name = 'Создать заказ';
	constructor( private apiService : HandbookService,
		private cacheService : HandbookCacheService ) {
		super();

		this.leftColumnBlocksForDesktop = [
			new ComponentData( RecommendationsComponent ),
			new ComponentData( ExpertiseComponent ),
			new ComponentData( CooperationTermsComponent ),
			new ComponentData( OfferComponent ),
			new ComponentData( ContactsComponent ),
		];

		this.rightColumnBlocksForDesktop = [
			new ComponentData( AskFormComponent )
		];

		this.blocksForMobile = [
			new ComponentData( RecommendationsComponent ),
			new ComponentData( ExpertiseComponent ),
			new ComponentData( CooperationTermsComponent ),
			new ComponentData( OfferComponent ),
			new ComponentData( ContactsComponent )
		];

		this.apiService.getHandbook().subscribe( x => {
			this.cacheService.modelSubject.next( x.value );
		} );
	}
}
