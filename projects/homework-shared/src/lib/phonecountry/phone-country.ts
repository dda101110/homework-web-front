import { Component, NgModule, OnInit, Input, forwardRef, ElementRef, HostListener, ViewChild, Output, EventEmitter } from '@angular/core';
import { FormGroup, FormControl } from '@angular/forms';
import { InputMaskModule, InputMask } from "../inputmask/inputmask";
import { CommonModule } from '@angular/common';
import { NG_VALUE_ACCESSOR, ControlValueAccessor } from '@angular/forms';

export const PHONECOUNTRY_VALUE_ACCESSOR: any =
{
	provide: NG_VALUE_ACCESSOR,
	useExisting: forwardRef(() => PhoneCountryComponent),
	multi: true
};

@Component({
    selector: 'p-phone-country',
    template: `<div class="result-content-field result-content__phone">
				  <div #dropdown class='dropdown' id='flag-dropdown'>
				    <div class='dropdown-button' [ngClass]="currentPhone.cssClass" (click)="toogleDropdown( $event )"></div>
				    <ul class='dropdown-selection' [ngClass]="isActiveCountrySelection ? 'active' : ''">
				      @for (phone of phonesDic | keyvalue; track phone) {
				        <li [ngClass]="phone.value.isCheck ? 'check' : ''" class="{{phone.value.cssClass}}" (click)="selectCountry( $event )">{{phone.key}}</li>
				      }
				    </ul>
				  </div>
				  <p-inputMask #input styleClass="formInput {{currentPhone.additionalClass}} {{classList.join(' ')}}" inputId={{inputId}} [required]="required" inputmode="numeric"
				  [mask]="currentPhone.mask" [placeholder]="currentPhone.placeholder" (onBlur)="onChange( $event.currentTarget.value )"></p-inputMask>
				</div>`,
    styleUrls: ['./phone-country.less'],
    providers: [PHONECOUNTRY_VALUE_ACCESSOR],
    standalone: false
})
export class PhoneCountryComponent implements OnInit, ControlValueAccessor
{
	@Input() classList: string[] = [];

	@Input() inputId: string;

	@Input() required: boolean = true;

	@Input() phonesDic : { [ firstNumber : string ] : Phone } =
	{
		"Россия +7": { countryCode: 7, placeholder: "+7 ___ ___ __ __", mask: "+7 999 999 99 99", cssClass: "ru-flag", isCheck: true, additionalClass: null },
		"Другая страна": { countryCode: 999, placeholder: "+______________", mask: "+9999999999_____", cssClass: "another-flag", isCheck: false, additionalClass: null },
		// "Украина +380": { countryCode: 380, placeholder: "+380 ________", mask: "+380 99 999 99 99", cssClass: "ua-flag", isCheck: false, additionalClass: null },
		// "Белоруссия +375": { countryCode: 375, placeholder: "+375 ________", mask: "+375 99 999 99 99", cssClass: "br-flag", isCheck: false, additionalClass: null },
		// "Китай +86": { countryCode: 86, placeholder: "+86 ________", mask: "+86 99 999 999999", cssClass: "cn-flag", isCheck: false, additionalClass: null }
	};

	@Input() parentForm: FormGroup;

	val1: number;

	@ViewChild( 'input', { static: true } )
	public inputViewChild: InputMask;

	@ViewChild( 'dropdown', { static: true } )
	private dropdownViewChild: ElementRef;

	isActiveCountrySelection: boolean = false;

	currentPhone: Phone;
	@Output() changed: EventEmitter<string> = new EventEmitter();
	@Input() phoneNumber: string;

	ngOnInit()
	{
		if ( this.parentForm ) {
			this.parentForm.controls[ this.inputId ].setValidators( this.validate );
			this.parentForm.controls[ this.inputId ].updateValueAndValidity();
		}

		for( var key in this.phonesDic )
		{
			if( this.phonesDic[key].isCheck )
			{
				this.currentPhone = this.phonesDic[key];
				break;
			}
		}
	}

	toogleDropdown(event)
	{
		this.isActiveCountrySelection = !this.isActiveCountrySelection;
	}

	selectCountry(event)
	{
		var selectedPhone = this.phonesDic[event.target.textContent];

		if( selectedPhone == this.currentPhone )
			return;

		this.currentPhone.isCheck = false;
		selectedPhone.isCheck = true;

		this.currentPhone = selectedPhone;
		this.inputViewChild.mask = this.currentPhone.mask;
		this.inputViewChild.placeholder = this.currentPhone.placeholder;

		this.isActiveCountrySelection = false;

		this.onChange( null );
	}

	@HostListener( 'document:click', ['$event'] )
	clickout( event )
	{
		if( this.dropdownViewChild.nativeElement.contains( event.target ) )
			return;

		if ( this.isActiveCountrySelection )
			this.isActiveCountrySelection = false;
	}

	onChange( value ) {
		this.changed.emit( value );
	}
	onTouched;

	writeValue ( value ) : void {
		if ( value ) {
			this.setPhone( value );
		}
	}

	setPhone ( phoneNumber : string ) : void {
		for ( var key in this.phonesDic ) {
			let phoneTemplate = this.phonesDic[ key ];
			if ( phoneNumber.startsWith( phoneTemplate.countryCode.toString() ) ) {
				this.currentPhone.isCheck = false;
				phoneTemplate.isCheck = true;
				this.currentPhone = phoneTemplate;
				break;
			}
		}
		setTimeout( () => {
			this.inputViewChild.writeValue( phoneNumber );
		}, 1 );
	}

	registerOnChange(fn): void { this.onChange = fn; }

	registerOnTouched(fn): void { this.onTouched = fn; }

	validate( { value }: FormControl )
	{
		if( value!= null && value !== "" )
			return null;

		return { required: true};
	}
}

@NgModule({
	imports: [CommonModule, InputMaskModule],
	exports: [PhoneCountryComponent],
	declarations: [PhoneCountryComponent]
} )
export class PhoneCountryModule { }

export class Phone
{
	placeholder: string;
	mask: string;
	cssClass: string;
	isCheck: boolean;
	additionalClass : string;
	countryCode : number;
}
