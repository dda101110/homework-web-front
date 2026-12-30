import { Component, ComponentRef, ViewChild, ViewContainerRef } from '@angular/core';
import { BasePageComponent } from '../../../core/content/page-template/base-page.component';
import { ComponentData } from '../../../../../homework-shared/src/lib/core/component-data.model';
import { AskFormComponent } from '../ask-form/ask-form.component';
import { QuestionsComponent } from '../questions/questions.component';
import { YourQuestionsComponent } from '../your-questions/your-questions.component';
import { AskFormPopupComponent } from '../ask-form-popup/ask-form-popup.component';
import { FaqSectionModel, FaqService } from '../../../api-service/api-service';
import { FaqCacheService } from '../services/faq-cache-service';


@Component( {
	templateUrl : './root-container.html',
	styleUrls : [
		'./../../../shared/tabs.less',
		'./root-container.less'
	],
	standalone : false
} )
export class FaqPage extends BasePageComponent {

	@ViewChild( 'popupContainer', { read : ViewContainerRef } ) popupContainer;

	sections : FaqSectionModel[] = [];
	
	constructor( private apiService : FaqService,
		private apiCacheService : FaqCacheService ) {
		super();
		this.apiService.getFaqs().subscribe( x => {
			this.sections = x.value;
			this.apiCacheService.sectionsSubjects.next( x.value );
		} );

		this.leftColumnBlocksForDesktop = [
			new ComponentData( QuestionsComponent ),
			new ComponentData( YourQuestionsComponent )
		];

		this.rightColumnBlocksForDesktop = [
			new ComponentData( AskFormComponent )
		];

		this.blocksForMobile = [
			new ComponentData( QuestionsComponent ),
			new ComponentData( YourQuestionsComponent )
		];
	}

	openAskFormPopup() : void {
		this.popupContainer.clear();

		const paymentComponentRef : ComponentRef<AskFormPopupComponent> = this.popupContainer.createComponent( AskFormPopupComponent );
		paymentComponentRef.instance.displayPopup = true;
	}
}
