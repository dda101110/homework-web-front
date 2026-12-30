import { Component, Input, ElementRef, Renderer2, NgZone } from '@angular/core';
import { TimerService } from '../../../../homework-shared/src/lib/timer-service/timer.service';
import { TimerModel } from '../../../../homework-shared/src/lib/timer-service/timer-model';
import { PopupIconViewModel } from '../../api-service/api-service';
import { Subscription } from 'rxjs';

@Component( {
	selector : 'popup-icon',
	templateUrl : './popup-icon.html',
	styleUrls : ['./popup-icon.component.less'],
	providers : [TimerService],
	standalone : false
} )

export class PopupIconComponent {
	@Input() public model : PopupIconViewModel;

	isHidden : boolean = true;
	isExpanded : boolean = false;
	isCollapsed : boolean = false;
	collapsedHeight : number = 0;
	collapsedWidth : number = 0;
	expandedHeight : number = 0;
	expandedWidth : number = 0;
	popupIcon : HTMLElement | null = null;
	cookieName : string = 'popupIconClosedAt';
	timer : TimerModel = new TimerModel();

	constructor(
		private timerService : TimerService,
		private el : ElementRef,
		private renderer : Renderer2,
		private ngZone : NgZone ) {
	}

	ngOnInit() : void {
		this.initIcon();
	}

	initIcon() : void {
		if( this.model == null )
			return;

		if( document.cookie.split( ';' ).some( ( item ) => item.trim().startsWith( this.cookieName + '=' ) ) )
			return;

		if( this.model.timerText == null )
			this.timerService.startTimer( this.model.endDate );

		this.showIcon();

		const subs : Subscription = this.timerService.modelSubject.subscribe( x => {
			this.timer = x;

			if( !x.timerExpired )
				return;

			this.closeIcon();

			subs.unsubscribe();
		} );
	}

	ngAfterViewInit() : void {
		this.popupIcon = this.el.nativeElement.querySelector( 'div.popup-icon' );
	}

	closeIcon() : void {
		const date : Date = new Date();
		date.setTime( date.getTime() + ( 30 * 60 * 1000 ) );
		document.cookie = this.cookieName + '=' + new Date().toUTCString() +'; expires=' + date.toUTCString() + ';';
		this.isHidden = true;
	}

	expandeIcon() : void {
		this.isExpanded = true;
		this.isCollapsed = false;

		if( this.expandedHeight == 0 ) {
			this.ngZone.runOutsideAngular( () => {
				this.collapsedHeight = this.popupIcon.scrollHeight;
				this.collapsedWidth = this.popupIcon.scrollWidth;

				this.ngZone.runOutsideAngular( () => {
					this.renderer.setStyle( this.popupIcon, 'height', this.collapsedHeight + 'px' );
					this.renderer.setStyle( this.popupIcon, 'width', this.collapsedWidth + 'px' );
				} );

				const iconClone : HTMLElement = this.popupIcon.cloneNode( true ) as HTMLElement;

				iconClone.classList.add( 'expanded' );

				this.renderer.setStyle( iconClone, 'transition', '' );
				this.renderer.setStyle( iconClone, 'right', '-9999px' );
				this.renderer.setStyle( iconClone, 'height', 'auto' );
				this.renderer.setStyle( iconClone, 'width', 'auto' );

				document.body.appendChild( iconClone );

				this.expandedHeight = iconClone.scrollHeight;
				this.expandedWidth = iconClone.scrollWidth;

				iconClone.remove();
			} );
		}

		this.renderer.setStyle( this.popupIcon, 'height', this.expandedHeight + 'px' );
		this.renderer.setStyle( this.popupIcon, 'width', this.expandedWidth + 'px' );
	}

	collapseIcon() : void {
		this.isExpanded = false;
		this.isCollapsed = true;

		this.renderer.setStyle( this.popupIcon, 'height', this.collapsedHeight + 'px' );
		this.renderer.setStyle( this.popupIcon, 'width', this.collapsedWidth + 'px' );
	}

	showIcon() : void {
		this.isHidden = false;
	}
}