import { Component, Input } from '@angular/core';
import { AbstractControlDirective, AbstractControl } from '@angular/forms';
/**
 *
 *
 * @export
 * @Input() [showCount] колличество отображаемых ошибок
 * @Input() [control] валидируемый контрол
 * @class ShowErrorsComponent
 */
@Component( {
	selector : 'show-errors',
	template : `
	@if (shouldShowErrors()) {
	  <div>
	    @for (error of listOfErrors(); track error; let it = $index) {
	      <inputValidationError  styleClass="formInputValidationError {{styleClass}}"
	        >
	        {{error}}
	        <ng-content></ng-content>
	      </inputValidationError>
	    }
	  </div>
	}
	`,
	styleUrls : ['./showerrors.less'],
	standalone : false
} )
export class ShowErrorsComponent {
	private static readonly errorMessages = {
		'required' : () => 'Обязательное поле',
		'email' : () => 'Неправильный email',
		'minlength' : ( params ) => 'Минимальное количество символов ' + params.requiredLength,
		'maxlength' : ( params ) => 'Максимальное допустимое количество символов ' + params.requiredLength,
		'pattern' : ( params ) => 'Требуемый шаблон: ' + params.requiredPattern,
		'*' : ( params ) => params.message
	};

	@Input() styleClass = '';

	@Input() showCount = 1;
	@Input() private control : AbstractControlDirective | AbstractControl;

	shouldShowErrors() : boolean {
		return this.control &&
			this.control.errors &&
			( this.control.dirty || this.control.touched );
	}

	listOfErrors() : string[] {
		return Object.keys( this.control.errors )
			.map( field => this.getMessage( field, this.control.errors[field] ) ).splice( 0, this.showCount );
	}

	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	private getMessage( type : string, params : any ) : string {
		return ( ShowErrorsComponent.errorMessages[ type ] || ShowErrorsComponent.errorMessages[ '*' ] )( params );
	}

}
