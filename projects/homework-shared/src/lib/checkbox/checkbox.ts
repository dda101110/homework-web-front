import { NgModule, Component, Input, Output, EventEmitter, forwardRef, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NG_VALUE_ACCESSOR, ControlValueAccessor } from '@angular/forms';

export const CHECKBOX_VALUE_ACCESSOR: any = {
	provide: NG_VALUE_ACCESSOR,
	useExisting: forwardRef( () => CheckboxComponent ),
	multi: true
};

@Component( {
    selector: 'checkbox',
    template: `
		<div [ngStyle]="style" [ngClass]="['checkbox', 'colorClass']" [class]="styleClass">
		<input #cb type="checkbox" [attr.id]="inputId" [name]="name" [value]="value" [attr.checked]="checked ? '' : null" (focus)="onFocus($event)" (blur)="onBlur($event)"
		[ngClass]="{'ui-state-focus':focused}" (change)="handleChange($event)" [disabled]="disabled" [attr.tabindex]="tabindex">
		<label (click)="onClick($event,cb,true)"[attr.for]="inputId" [class.checked-partially]="checkedPartially"></label>
		<div (click)="onClick($event,cb,true)" class="checkbox-label">{{label}}<ng-content></ng-content></div>
		 </div>
		`,
    providers: [CHECKBOX_VALUE_ACCESSOR],
    styleUrls: ['./checkbox.less'],
    standalone: false
} )
export class CheckboxComponent implements ControlValueAccessor {

	@Input()
	value: any;

	@Input()
	name: string;

	@Input()
	disabled: boolean;

	@Input()
	binary: string;

	@Input()
	label: string;

	@Input()
	tabindex: number;

	@Input()
	inputId: string;

	@Input()
	style: any;

	@Input()
	styleClass: string;

	@Input()
	colorClass: string = '';

	@Input()
	checked: boolean;

	@Output()
	onChange: EventEmitter<any> = new EventEmitter();

	model: any;

	onModelChange: Function = () => {};

	onModelTouched: Function = () => {};

	focused: boolean = false;

	@Input()
	checkedPartially: boolean = true;
	constructor( private cd: ChangeDetectorRef ) {}

	onClick( event, checkbox, focus: boolean ) {

		if( this.disabled ) {
			return;
		}

		this.checked = !this.checked;
		this.updateModel();

		if( focus ) {
			checkbox.focus();
		}
	}

	updateModel() {
		if( !this.binary ) {
			if( this.checked )
				this.addValue();
			else
				this.removeValue();

			this.onModelChange( this.model );
		}
		else {
			this.onModelChange( this.checked );
		}
		if ( this.checked ) {
			this.checkedPartially = false;
		}
		this.onChange.emit( this.checked );
	}

	handleChange( event ) {
		this.checked = event.target.checked;
		this.updateModel();
	}

	isChecked(): boolean {
		if( this.binary )
			return this.model;
		else
			return this.model && this.model.indexOf( this.value ) > -1;
	}

	removeValue() {
		this.model = this.model.filter( val => val !== this.value );
	}

	addValue() {
		if( this.model )
			this.model = [...this.model, this.value];
		else
			this.model = [this.value];
	}

	onFocus( event ) {
		this.focused = true;
	}

	onBlur( event ) {
		this.focused = false;
		this.onModelTouched();
	}

	writeValue( model: any ): void {
		this.model = model;
		this.checked = this.isChecked();
		this.cd.markForCheck();
	}

	registerOnChange( fn: Function ): void {
		this.onModelChange = fn;
	}

	registerOnTouched( fn: Function ): void {
		this.onModelTouched = fn;
	}

	setDisabledState( val: boolean ): void {
		this.disabled = val;
	}
}

@NgModule( {
	imports: [CommonModule],
	exports: [CheckboxComponent],
	declarations: [CheckboxComponent]
} )
export class CheckboxModule {
}
