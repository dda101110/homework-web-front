import { NgModule, Component, ElementRef, OnInit, Input, forwardRef, Output, EventEmitter, ViewChild, Renderer2, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DomHandler } from '../common/domhandler';
import { NG_VALUE_ACCESSOR, ControlValueAccessor } from '@angular/forms';
import { NgClickOutsideDirective } from 'ng-click-outside2';
import { DropdownOptionModule } from './dropdown-option/dropdown-option.component';
export const DROPDOWN_VALUE_ACCESSOR : any = {
	provide: NG_VALUE_ACCESSOR,
	useExisting: forwardRef( () => DropdownComponent ),
	multi: true
};

export class DropdownItem {
	constructor ( public label : string, public value : any ) {
	}
}

@Component( {
    selector: 'dropdown-comp',
    template: `
	<div [ngClass]="{ 'formStyle': isFormStyle, 'scroller': isScrollerStyle}" [class]="styleClass" clickOutside (clickOutside)="hide()"
	  #dropdown>
	  <div #sizeChecker class="dropdown__open" (click)="onMouseclick($event)">
	    <p>
	      <span class="scroll">{{selectedItem.label}}</span>
	      @if (!isScrollerStyle) {
	        <span class="arrow down"></span>
	      }
	    </p>
	    @if (isScrollerStyle) {
	      <span class="arrow down"></span>
	    }
	  </div>
	  <div #panel class="list" [hidden]="!panelVisible">
	    <div class="list__selected-item" (click)="hide()">
	      <p>
	        <span class="scroll">{{selectedItem.label}}</span>
	        @if (!isScrollerStyle) {
	          <span class="arrow up"></span>
	        }
	      </p>
	      @if (isScrollerStyle) {
	        <span class="arrow up"></span>
	      }
	    </div>
	    <ul class="list__items">
	      @for (option of items; track option; let i = $index) {
	        <li
	          [hidden]="selectedItem == option"
                    [ngClass]="{'ui-dropdown-item ui-corner-all':true, 'ui-state-highlight':(selectedItem == option),
                    'ui-dropdown-item-empty':!option.label||option.label.length === 0}"
	          (click)="onItemClick($event, option)">
	          <span #sc class="scroll" [ngClass]="{'scroll-on': option.label.length > 100 }">
	            {{option.label}}
	          </span>
	        </li>
	      }
	    </ul>
	  </div>
	</div>`,
    providers: [DROPDOWN_VALUE_ACCESSOR, DomHandler],
    styleUrls: ['./dropdown.less'],
    standalone: false
} )
export class DropdownComponent implements OnInit, ControlValueAccessor {
	@ViewChild( 'dropdown', { static: true } ) dropdown : ElementRef;
	@Input() isFormStyle = false;
	@Input() isScrollerStyle = true;
	@Input() selectedItem : DropdownItem | { label : string, value : string };
	@Input() styleClass;
	@Input() inputId : string;
	@Output() onChange : EventEmitter<any> = new EventEmitter();

	protected _value : string;

	@Input() get value () : string {
		return this._value;
	}

	set value ( v : string ) {
		this._value = v;

		for ( let i = 0; i < this.items.length; i++ ) {
			if ( this.items[ i ].value === this.value ) {
				this.selectedItem = this.items[ i ];
			}
		}
	}


	@Input() set items ( items : DropdownItem[] | { label : string, value : string }[] ) {
		this._items = items;
		
		this.setDisabledState( false );
		this.selectedItem = this._items[ 0 ];

		for ( let i = 0; i < this.items.length; i++ ) {
			if ( this.items[ i ].value === this.value ) {
				this.selectedItem = this.items[ i ];
			}
		}
		
	}
	get items () { return this._items; }
	private _items : DropdownItem[] | { label : string, value : string }[] = [];
	panelVisible = false;
	private _onChange : Function = () => { };
	private _onTouched : Function = () => { };
	constructor ( private el : ElementRef, private _renderer : Renderer2, private changeDetector : ChangeDetectorRef ) { }
	writeValue ( value : any ) : void {
	}
	registerOnChange ( fn : ( _ : any ) => void ) : void {
		this._onChange = fn;
	}
	registerOnTouched ( fn : any ) : void {
		this._onTouched = fn;
	}
	setDisabledState ?( isDisabled : boolean ) : void {
		if ( isDisabled === true ) {
			this._renderer.addClass( this.dropdown.nativeElement, 'disabled' );
		}
		if ( isDisabled === false ) {
			this._renderer.removeClass( this.dropdown.nativeElement, 'disabled' );
		}
	}
	ngOnInit () {
		if ( this.items.length > 0 ) {
			this.selectedItem = this.items[ 0 ];
			for ( let i = 0; i < this.items.length; i++ ) {
				if ( this.items[ i ].value === this.value ) {
					this.selectedItem = this.items[ i ];
				}
			}
		}

		if ( !this.items.length ) {
			this.setDisabledState( true );
			this.selectedItem = { label: 'Без вариантов', value: null };
		}
	}

	onMouseclick ( event ) {
		if ( this.panelVisible )
			this.hide();
		else {
			this.show();
		}
	}

	show () {
		this.panelVisible = true;
	}

	hide () {
		this.panelVisible = false;
	}

	onItemClick ( event, option : DropdownItem | { label : string, value : string } ) {
		this.selectItem( event, option );
		this.hide();
	}

	selectItem ( event, option : DropdownItem | { label : string, value : string } ) {
		this.selectedItem = option;
		this._onChange( option.value );
		this.onChange.emit( {
			event: event,
			value: option.value
		} );
	}
}

@NgModule( {
	imports: [ CommonModule, DropdownOptionModule, NgClickOutsideDirective ],
	exports: [ DropdownComponent ],
	declarations: [ DropdownComponent ]
} )
export class DropdownModule { }
