import {
  NgModule, Component, ElementRef, AfterViewInit,
  AfterViewChecked, OnDestroy, Input, Output, EventEmitter,
  Renderer2, ViewChild, Inject,
  DOCUMENT
} from '@angular/core';
import { trigger, state, style, transition, animate } from '@angular/animations';
import { CommonModule } from '@angular/common';
import { SharedModule } from '../common/shared';
import { DomHandler } from '../common/domhandler';
/**
 * https://www.primefaces.org/primeng/#/dialog
 *
 * @export
 * @class PopupComponent
 * @implements {AfterViewInit}
 * @implements {AfterViewChecked}
 * @implements {OnDestroy}
 */
@Component( {
    selector: 'popup',
    template: `
	<div #overlay class="overlay" [hidden]="!visible">
	  <div #container
	    [ngClass]="{'ui-dialog ui-widget ui-widget-content ui-corner-all ui-shadow':true,'ui-dialog-rtl':rtl,'ui-dialog-draggable':draggable}"
	    [ngStyle]="style" [class]="styleClass"
	    [style.display]="visible ? 'block' : 'none'"
	    [style.width.px]="width"
	    [style.height.px]="height"
	    [style.minWidth.px]="minWidth"
	    [style.maxWidth.px]="maxWidth"
	    (mousedown)="moveOnTop()"
	    [@dialogState]="visible ? 'visible' : 'hidden'"
	    >
	    <div>
	      @if (showHeader) {
	        <div #titlebar
	          class="ui-dialog-titlebar ui-widget-header ui-helper-clearfix ui-corner-top"
	          (mousedown)="initDrag($event)"
	          (mouseup)="endDrag($event)"
	          >
	          @if (header) {
	            <span class="ui-dialog-title">{{header}}</span>
	          }
	          @if (subTitle) {
	            <span class="ui-dialog-subtitle">{{subTitle}}</span>
	          }
	          @if (closable) {
	            <a
	              [ngClass]="{'ui-dialog-titlebar-icon ui-dialog-titlebar-close ui-corner-all':true}"
	              role="button"
	              (click)="close($event);visible = false;"
	              (mousedown)="onCloseMouseDown($event)"
	              >
	              <span class="close-button"></span>
	            </a>
	          }
	        </div>
	      }
	      <div #content class="ui-dialog-content ui-widget-content" [ngStyle]="contentStyle">
	        <ng-content></ng-content>
	      </div>
	    </div>
	  </div>
	</div><!--overlay end-->
	`,
    animations: [
        trigger('dialogState', [
            state('hidden', style({
                opacity: 0
            })),
            state('visible', style({
                opacity: 1
            })),
            transition('visible => hidden', animate('400ms ease-in')),
            transition('hidden => visible', animate('400ms ease-out'))
        ])
    ],
    styleUrls: ['./popup.less'],
    providers: [DomHandler],
    standalone: false
} )
export class PopupComponent implements AfterViewInit, AfterViewChecked, OnDestroy {

	initializedAfterVisible = false;

	@Input() header : string;

	@Input() subTitle : string;

	@Input() draggable = true;

	@Input() scrollable = false;

	@Input() minWidth = 320;

	@Input() maxWidth = 500;

	@Input() minHeight = 150;

	@Input() width : any;

	@Input() height : any;

	@Input() positionLeft : number;

	@Input() positionTop : number;

	@Input() contentStyle : any;

	@Input() modal : boolean;

	@Input() closeOnEscape = true;

	@Input() dismissableMask : boolean;

	@Input() rtl : boolean;

	@Input() closable = true;

	@Input() responsive = true;

	@Input() appendTo : any = 'body';

	@Input() style : any;

	@Input() styleClass : string;

	@Input() showHeader = true;

	@Input() breakpoint = 640;

	@Input() blockScroll = false;

	@Input() secondPopup = false;

	@ViewChild( 'overlay', { static: true } ) overlayViewChild : ElementRef;

	@ViewChild( 'container', { static: true } ) containerViewChild : ElementRef;

	@ViewChild( 'titlebar', { static: true } ) headerViewChild : ElementRef;

	@ViewChild( 'content', { static: true } ) contentViewChild : ElementRef;

	@Output() onShow : EventEmitter<any> = new EventEmitter();

	@Output() onHide : EventEmitter<any> = new EventEmitter();

	@Output() visibleChange : EventEmitter<any> = new EventEmitter();

	_visible = false;

	dragging : boolean;

	documentDragListener : Function;

	resizing : boolean;

	documentResizeListener : Function;

	documentResizeEndListener : Function;

	documentResponsiveListener : Function;

	documentEscapeListener : Function;

	maskClickListener : Function;

	lastPageX : number;

	lastPageY : number;

	mask : HTMLDivElement;

	closeIconMouseDown : boolean;

	preWidth : number;

	preventVisibleChangePropagation : boolean;

	executePostDisplayActions : boolean;

	initialized : boolean;

	constructor ( public el : ElementRef, public domHandler : DomHandler, public renderer : Renderer2, @Inject(DOCUMENT) private document: Document ) { }

	@Input() get visible () : boolean {
		return this._visible;
	}

	set visible( val: boolean ) {
		if ( this._visible != val ) {
			this.visibleChange.emit( val );
		}
		this._visible = val;
		this.scrollControl( val );
		if ( this.initialized && this.overlayViewChild && this.overlayViewChild.nativeElement ) {
			if ( this._visible )
				this.show();
			else {
				if ( this.preventVisibleChangePropagation )
					this.preventVisibleChangePropagation = false;
				else
					this.hide();
			}
		}
	}
	scrollControl ( visible : boolean ) {
		if ( visible ) {
			document.body.style.overflowY = 'hidden';
			document.body.classList.add( 'popup-opened' );
		} else if( !this.secondPopup ) {
			document.body.style.overflowY = 'auto';
			document.body.classList.remove( 'popup-opened' );
		}
	}
	ngAfterViewChecked () {
		if ( this.executePostDisplayActions ) {
			this.onShow.emit( {} );
			this.executePostDisplayActions = false;
		}
	}

	show () {
		this.executePostDisplayActions = true;
		this.containerViewChild.nativeElement.style.zIndex = String( ++DomHandler.zindex );
		this.bindGlobalListeners();
		if ( this.modal ) {
			this.enableModality();
		}
	}

	hide () {
		this.onHide.emit( {} );
		this.unbindMaskClickListener();
		this.unbindGlobalListeners();

		if( this.overlayViewChild && this.appendTo && this.appendTo !== 'body' && this.overlayViewChild.nativeElement.parentNode )
		{
			const popupTemplate : HTMLElement = this.findCustomContainer();
			popupTemplate.setAttribute( 'style', 'display:none;' );
			popupTemplate.removeChild( this.overlayViewChild.nativeElement );
		}

		if ( this.modal ) {
			this.disableModality();
		}
	}

	close ( event : Event ) {
		this.scrollControl( false );
		this.preventVisibleChangePropagation = true;
		this.hide();
		event.preventDefault();
	}
	append () {
		if ( this.appendTo && this.overlayViewChild ) {
			if( this.appendTo === 'body' )
			{
				this.document.body.appendChild( this.overlayViewChild.nativeElement );
			}
			else
			{
				const popupTemplate : HTMLElement = this.findCustomContainer();
				popupTemplate.setAttribute( 'style', 'display:block;' );
				this.domHandler.appendChild( this.overlayViewChild.nativeElement, popupTemplate );
			}
		}
	}

	private findCustomContainer() : HTMLElement {
		return this.domHandler.find( this.document.body, 'template[id="' + this.appendTo + '"]' )[ 0 ];
	}

	ngAfterViewInit () {
		this.initialized = true;
		this.initializedAfterVisible = true;
		this.append();
		if ( this.visible ) {
			this.show();
		}
	}

	center () {
		let elementWidth = this.domHandler.getOuterWidth( this.containerViewChild.nativeElement );
		let elementHeight = this.domHandler.getOuterHeight( this.containerViewChild.nativeElement );
		if ( elementWidth == 0 && elementHeight == 0 ) {
			this.containerViewChild.nativeElement.style.visibility = 'hidden';
			this.containerViewChild.nativeElement.style.display = 'block';
			elementWidth = this.domHandler.getOuterWidth( this.containerViewChild.nativeElement );
			elementHeight = this.domHandler.getOuterHeight( this.containerViewChild.nativeElement );
			this.containerViewChild.nativeElement.style.display = 'none';
			this.containerViewChild.nativeElement.style.visibility = 'visible';
		}
		const viewport = this.domHandler.getViewport();
		const x = Math.max( ( viewport.width - elementWidth ) / 2, 0 );
		const y = Math.max( ( viewport.height - elementHeight ) / 2, 0 );

		this.containerViewChild.nativeElement.style.left = x + 'px';
		this.containerViewChild.nativeElement.style.top = y + 'px';
	}

	enableModality () {
		if ( !this.mask ) {
			this.mask = this.document.createElement( 'div' );
			this.mask.style.zIndex = String( parseInt( this.containerViewChild.nativeElement.style.zIndex, 10 ) - 1 );
			this.domHandler.addMultipleClasses( this.mask, 'ui-widget-overlay ui-dialog-mask' );

			if ( this.closable && this.dismissableMask ) {
				this.maskClickListener = this.renderer.listen( this.mask, 'click', ( event : any ) => {
					this.close( event );
				} );
			}
			this.document.body.appendChild( this.mask );
			if ( this.blockScroll ) {
				this.domHandler.addClass( this.document.body, 'ui-overflow-hidden' );
			}
		}
	}

	disableModality () {
		if ( this.mask ) {
			this.document.body.removeChild( this.mask );
			if ( this.blockScroll ) {
				this.domHandler.removeClass( this.document.body, 'ui-overflow-hidden' );
			}
			this.mask = null;
		}
	}

	unbindMaskClickListener () {
		if ( this.maskClickListener ) {
			this.maskClickListener();
			this.maskClickListener = null;
		}
	}

	moveOnTop () {
		this.containerViewChild.nativeElement.style.zIndex = String( ++DomHandler.zindex );
	}

	onCloseMouseDown ( event : Event ) {
		this.closeIconMouseDown = true;
	}

	initDrag ( event : MouseEvent ) {
		if ( this.closeIconMouseDown ) {
			this.closeIconMouseDown = false;
			return;
		}

		if ( this.draggable ) {
			this.dragging = true;
			this.lastPageX = event.pageX;
			this.lastPageY = event.pageY;
		}
	}

	onDrag ( event : MouseEvent ) {
		if ( this.dragging ) {
			const deltaX = event.pageX - this.lastPageX;
			const deltaY = event.pageY - this.lastPageY;
			const leftPos = parseInt( this.containerViewChild.nativeElement.style.left, 10 );
			const topPos = parseInt( this.containerViewChild.nativeElement.style.top, 10 );

			this.containerViewChild.nativeElement.style.left = leftPos + deltaX + 'px';
			this.containerViewChild.nativeElement.style.top = topPos + deltaY + 'px';

			this.lastPageX = event.pageX;
			this.lastPageY = event.pageY;
		}
	}

	endDrag ( event : MouseEvent ) {
		if ( this.draggable ) {
			this.dragging = false;
		}
	}

	onResize ( event : MouseEvent ) {
		if ( this.resizing ) {
			const deltaX = event.pageX - this.lastPageX;
			const deltaY = event.pageY - this.lastPageY;
			const containerWidth = this.domHandler.getOuterWidth( this.containerViewChild.nativeElement );
			const containerHeight = this.domHandler.getOuterHeight( this.containerViewChild.nativeElement );
			const contentHeight = this.domHandler.getOuterHeight( this.contentViewChild.nativeElement );
			const newWidth = containerWidth + deltaX;
			const newHeight = containerHeight + deltaY;

			if ( newWidth > this.maxWidth ) {
				this.containerViewChild.nativeElement.style.width = newWidth + 'px';
			}

			if ( newHeight > this.minHeight ) {
				this.containerViewChild.nativeElement.style.height = newHeight + 'px';
				this.contentViewChild.nativeElement.style.height = contentHeight + deltaY + 'px';
			}

			this.lastPageX = event.pageX;
			this.lastPageY = event.pageY;
		}
	}

	bindGlobalListeners () {
		if ( this.draggable ) {
			this.bindDocumentDragListener();
		}

		if ( this.closeOnEscape && this.closable ) {
			this.bindDocumentEscapeListener();
		}
	}

	unbindGlobalListeners () {
		this.unbindDocumentDragListener();
		this.unbindDocumentEscapeListener();
	}

	bindDocumentDragListener () {
		this.documentDragListener = this.renderer.listen( 'document', 'mousemove', ( event ) => {
			this.onDrag( event );
		} );
	}

	unbindDocumentDragListener () {
		if ( this.documentDragListener ) {
			this.documentDragListener();
			this.documentDragListener = null;
		}
	}

	bindDocumentEscapeListener () {
		this.documentEscapeListener = this.renderer.listen( 'document', 'keydown', ( event ) => {
			if ( event.which === 27 ) {
				if ( parseInt( this.containerViewChild.nativeElement.style.zIndex, 10 ) === DomHandler.zindex ) {
					this.close( event );
				}
			}
		} );
	}

	unbindDocumentEscapeListener () {
		if ( this.documentEscapeListener ) {
			this.documentEscapeListener();
			this.documentEscapeListener = null;
		}
	}

	ngOnDestroy () {
		this.initialized = false;

		this.disableModality();

		this.unbindGlobalListeners();

		if ( this.appendTo ) {
			this.el.nativeElement.appendChild( this.overlayViewChild.nativeElement );
		}

		this.unbindMaskClickListener();
	}

}

@NgModule( {
	imports: [ CommonModule ],
	exports: [ PopupComponent, SharedModule ],
	declarations: [ PopupComponent ]
} )
export class PopupModule { }
