import { CommonModule } from '@angular/common';
import { AfterViewInit, Directive, ElementRef, EventEmitter, HostBinding, HostListener, Input, NgModule, OnDestroy, Output } from '@angular/core';
import { GlobalEventService, Subscriber } from '../core/services/global-event.service';
import { PreventDoubleSubmitEvent } from './prevent-double-submit-event';
import { FormGroup } from '@angular/forms';

@Directive( {
    selector: 'custom-button[type=submit], button[type=submit], input[type=submit]',
    standalone: false
} )
export class PreventDoubleSubmit implements AfterViewInit, OnDestroy {

	@Output() submit : EventEmitter<PreventDoubleSubmitEvent> = new EventEmitter();
	@Input() multiSubmitFor : string;
	@Input() form : FormGroup;
	@HostBinding( 'class.submiting' ) isSubmiting = false;

	enableSubmitSubscription : Subscriber;
	disableSubmitSubscription : Subscriber;
	
	constructor(
		private element : ElementRef,
		private eventService : GlobalEventService
	) {	}

	ngAfterViewInit() : void {
		if( this.multiSubmitFor ) {
			this.enableSubmitSubscription = this.eventService.subscribe( 'enable-submit', formName => {
				if( this.multiSubmitFor == formName ) {
					this.disable( false, false );
				}
			} );

			this.disableSubmitSubscription = this.eventService.subscribe( 'disable-submit', formName => {
				if( this.multiSubmitFor == formName ) {
					this.disable( true, false );
				}
			} );
		}
	}

	@HostListener( 'click' )
	onClick() : void {
		if( this.isSubmiting ) {
			return;
		}

		if( this.form && !this.form.valid ) {
			this.form.markAllAsTouched();
			return;
		}

		this.disable( true );

		const submitEvent : PreventDoubleSubmitEvent = new PreventDoubleSubmitEvent();
		submitEvent.enableSubmit = () => { this.enableSubmit(); };
		this.submit.emit( submitEvent );
	}

	private disable( value : boolean, withOtherButtons : boolean = true ) : void {
		if( this.isSubmiting == value )
			return;
		
		this.isSubmiting = value;
		this.disableSubmit( value );

		if( this.multiSubmitFor && withOtherButtons ) {
			if( value ) {
				this.eventService.trigger( 'disable-submit', this.multiSubmitFor );
			}
			else {
				this.eventService.trigger( 'enable-submit', this.multiSubmitFor );
			}
		}
	}

	private disableSubmit( value : boolean ) : void {
		if( value )
			this.element.nativeElement.setAttribute( 'disabled', 'disabled' );
		else
			this.element.nativeElement.removeAttribute( 'disabled' );

		if( this.element.nativeElement.tagName == 'CUSTOM-BUTTON' ) {
			
			const button : Element = this.element.nativeElement.querySelector( '[type=submit]' );

			if( value )
				button.setAttribute( 'disabled', 'disabled' );
			else
				button.removeAttribute( 'disabled' );
		}
	}

	private enableSubmit() : void {
		this.disable( false );
	}

	ngOnDestroy() : void {
		if( this.enableSubmitSubscription ) {
			this.eventService.unsubscribe( this.enableSubmitSubscription );
		}

		if( this.disableSubmitSubscription )
			this.eventService.unsubscribe( this.disableSubmitSubscription );
	}
}
@NgModule( {
	imports : [CommonModule],
	exports : [PreventDoubleSubmit],
	declarations : [PreventDoubleSubmit]
} )
export class PreventDoubleSubmitModule { }