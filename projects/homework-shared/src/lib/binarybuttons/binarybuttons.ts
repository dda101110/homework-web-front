import { CommonModule } from "@angular/common";
import { ChangeDetectorRef, Component, ElementRef, EventEmitter, forwardRef, Input, NgModule, OnInit, Output, ViewChild } from "@angular/core";
import { ControlValueAccessor, FormControl, FormGroup, NG_VALUE_ACCESSOR } from "@angular/forms";

export const BINARYBUTTONS_VALUE_ACCESSOR: any =
{
	provide: NG_VALUE_ACCESSOR,
	useExisting: forwardRef( () => BinaryButtonsComponent ),
	multi: true
};

@Component( {
    selector: 'binary-buttons',
    template: `<div class="binary-buttons">
					<div class="binary-buttons__button yes-button" (click)="onClick( true )" [ngClass]="{'selected': value}">Да</div>
					<div class="binary-buttons__button no-button" (click)="onClick( false )" [ngClass]="{'selected': !value}">Нет</div>
					<input #input [attr.id]="inputId" type="hidden" [attr.required]="required" [attr.formControlName]="formControlName" [name]="name" [value]="value"
						[attr.checked]="value ? '' : null" (change)="handleChange($event)" [disabled]="disabled" [attr.tabindex]="tabindex"/>
			</div>`,
    styleUrls: ['./binarybuttons.less'],
    providers: [BINARYBUTTONS_VALUE_ACCESSOR],
    standalone: false
} )
export class BinaryButtonsComponent implements ControlValueAccessor {
	@ViewChild( 'input',{ static: true } ) inputViewChild: ElementRef;

	@Input() name: string;

	@Input() parentForm: FormGroup;

	@Input() formControlName: string;

	@Input() inputId: string;

	@Input() required: boolean;

	@Input() disabled: boolean;

	@Input() tabindex: number;

	@Output() onChange: EventEmitter<any> = new EventEmitter();

	model: any;

	value: any;

	onModelChange: Function = () => { };

	onModelTouched: Function = () => { };

	constructor( private cd: ChangeDetectorRef ) { }

	ngOnInit() {
		this.value = false;

		this.parentForm.controls[this.inputId].setValidators( this.validate );
		this.parentForm.controls[this.inputId].updateValueAndValidity();
	}

	validate( { value }: FormControl ) {
		if( value != null && value !== "" )
			return null;

		return { required: true };
	}

	onClick( val: boolean ) {
		if( this.disabled )
		{
			return;
		}
		
		this.value = val;
		this.updateModel();
	}

	updateModel() {
		this.onModelChange( this.value );

		this.onChange.emit( this.value );
	}

	handleChange( event ) {
		this.value = event.target.checked;
		this.updateModel();
	}

	isChecked(): boolean {
		return this.model;
	}

	addValue() {
		if( this.model )
			this.model = [...this.model,this.value];
		else
			this.model = [this.value];
	}

	removeValue() {
		this.model = this.model.filter( val => val !== this.value );
	}

	writeValue( model: any ): void {
		this.model = model;
		this.value = this.isChecked();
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
	exports: [BinaryButtonsComponent],
	declarations: [BinaryButtonsComponent]
} )
export class BinaryButtonsModule { }
