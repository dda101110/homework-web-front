import { NgModule, Component, ElementRef, OnInit, Input, forwardRef, Output, EventEmitter, Renderer2,ChangeDetectorRef, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DomHandler } from '../common/domhandler';
import { NG_VALUE_ACCESSOR, ControlValueAccessor } from '@angular/forms';
import { NgClickOutsideDirective } from 'ng-click-outside2';
import { LsOptionModule } from './ls-option/ls-option.component';
export const LINKSELECT_VALUE_ACCESSOR: any = {
	provide: NG_VALUE_ACCESSOR,
	useExisting: forwardRef( () => AutocompleteComponent ),
	multi: true
};

export class LinkSelectItem {
	constructor(public label: string, public value: any) {
	}
}

export class AutocompleteEvent {
	constructor( public event : Event, public term : string, public control : AutocompleteComponent ) {
	}
}

@Component({
    selector: 'autocomplete',
    template: `
	<div #linkSelect class="autocomplete">
	  <ul class="list" [hidden]="!panelVisible">
	    @for (option of items; track option; let i = $index) {
	      <li
	        [hidden]="selectedItem == option"
                [ngClass]="{'highlight':(selectedItem == option),
                'ui-dropdown-item-empty':!option.label||option.label.length === 0}"
	        (click)="onItemClick($event, option)"
	        (clickOutside)="hide()">
	        <span #sc class="text" title="{{option.label.length > 40 ? option.label : null}}">
	          {{option.label}}
	        </span>
	      </li>
	    }
	  </ul>
	</div>`,
    providers: [LINKSELECT_VALUE_ACCESSOR, DomHandler],
    styleUrls: ['./autocomplete.less'],
    standalone: false
} )
export class AutocompleteComponent implements AfterViewInit {
	@Input() selectedItem: LinkSelectItem | { label: string, value: string };
	@Input() inputId: string;
	@Output() autoComplete : EventEmitter<any> = new EventEmitter();
	@Input() set items(items: LinkSelectItem[] | { label: string, value: string }[]){
		this._items = items;		
		this.selectedItem = this._items[0];		
	}
	get items(){ return this._items; }
	private _items: LinkSelectItem[] | { label: string, value: string }[] = [];
	panelVisible = false;
	private input : HTMLInputElement;

    ngAfterViewInit(): void {
		this.input = ( <HTMLInputElement>document.getElementById( this.inputId ) );
		this.input.addEventListener( 'keyup', e => {
			this.onKeyDown( e );
		} );
    }

	onMouseclick(event) {
		if (this.panelVisible)
			this.hide();
		else {
			this.show();
		}
	}

	onKeyDown ( $event ) {
		let term = this.input.value;

		if ( term.trim().length >= 3 ) {
			this.autoComplete.emit( new AutocompleteEvent(
				event,
				term,
				this
			) );
		}
	}

	updateValues ( newItems: LinkSelectItem[] ) {
		this.items.splice( 0, this.items.length );

		for ( let newItem of newItems ) {
			this.items.push( newItem );
		}

		if ( this.items.length > 0 )
			this.show();
		else
			this.hide();
	}

	show() {
		this.panelVisible = true;
	}

	hide () {
		this.panelVisible = false;
	}

	onItemClick(event, option: LinkSelectItem | { label: string, value: string }) {
		this.selectItem(event, option);
		this.hide();
	}

	selectItem(event, option: LinkSelectItem | { label: string, value: string }) {
		this.selectedItem = option;
		this.input.value = option.label;
	}
}

@NgModule({
	imports: [ CommonModule, NgClickOutsideDirective, LsOptionModule],
	exports: [AutocompleteComponent],
	declarations: [AutocompleteComponent]
})
export class AutocompleteModule { }
