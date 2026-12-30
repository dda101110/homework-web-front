import { Component, HostListener, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { CustomerCareModel, FaqService, InformationFaqSectionsModel } from '../../api-service/api-service';
import { FilterVisibilityService, PreventDoubleSubmitEvent } from 'homework-shared';

@Component( {
	selector : 'faq',
	templateUrl : './faq.html',
	styleUrls : [
		'./faq.component.less',
		'../../components/inputstyle/textinput/textinput.less'
	],
	standalone : false
} )
export class FaqComponent implements OnInit {
	errorMessage : string = null;
	message : string = null;
	imageHeight;

	form : FormGroup = new FormGroup( {
		text : new FormControl( '', [Validators.required] ),
		orderNumber : new FormControl( '' ),
		type : new FormControl( '1' )
	} );

	sections : InformationFaqSectionsModel = new InformationFaqSectionsModel();

	constructor(
		private apiService : FaqService,
		private filter : FilterVisibilityService ) {
	}

	options : { label : string, value : string }[] = [];

	ngOnInit() : void {
		
		this.options = [
			{ label : 'Вопрос по заказу', value : '1' },
			{ label : 'Отзыв', value : '2' },
			{ label : 'Что-то не работает', value : '3' },
			{ label : 'Хочу пожаловаться', value : '4' },
			{ label : 'Другое', value : '5' }
		];
		
		this.onResize();

		this.apiService.getInformationFaqs().subscribe( x => {
			this.sections = x;
		} ); 
	}

	isHidden( id : string ) : boolean {
		return this.filter.isHidden( id );
	}

	onSubmit( $event : PreventDoubleSubmitEvent ) : void {
		const model : CustomerCareModel = this.form.getRawValue();

		this.apiService.customerCareForm( model ).subscribe( x => {
			$event.enableSubmit();
			if( x.errorMessage ) {
				this.showError( x.errorMessage );
				return;
			}
			this.form.controls.text.reset();
			this.form.controls.orderNumber.reset();
			this.showMessage( 'Форма успешно отправлена' );
		} );
	}

	showError( errorMessage : string ) : void {
		this.errorMessage = errorMessage;
		setTimeout( () => {
			this.errorMessage = null;
		}, 5000 );
	}

	showMessage( message : string ) : void {
		this.message = message;
		setTimeout( () => {
			this.message = null;
		}, 5000 );
	}

	@HostListener( 'window:resize' )
	onResize() : void {
		let height : number = ( document.body.clientWidth - 44 ) * 0.44;

		if( height > 320 )
			height = 320;

		this.imageHeight = height + 'px';
	}
}
