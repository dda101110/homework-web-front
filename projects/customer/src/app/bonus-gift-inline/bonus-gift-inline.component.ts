import { Component, Input } from '@angular/core';
import { TimerService } from '../../../../homework-shared/src/lib/timer-service/timer.service';
import { TimerModel } from '../../../../homework-shared/src/lib/timer-service/timer-model';
import { Subscription } from 'rxjs';
import { BonusGiftInlineModel } from '../../api-service/api-service';

@Component( {
	selector : 'bonus-gift-inline',
	templateUrl : './bonus-gift-inline.html',
	styleUrls : ['./bonus-gift-inline.component.less'],
	providers : [TimerService],
	standalone : false
} )

export class BonusGiftInlineComponent {
	timer : TimerModel = new TimerModel();
	@Input() public model : BonusGiftInlineModel;

	isHidden : boolean = true;

	constructor( private timerService : TimerService ) {}

	ngOnInit() : void {
		this.initInline();
	}

	initInline() : void {
		const closedAt : Date = new Date( localStorage.getItem( 'giftInlineClosedAt' ) );
		const currentDate : Date = new Date();

		if( this.model == null )
			return;

		if( closedAt > new Date( currentDate.getTime() - 30 * 60 * 1000 ) )
			return;

		this.showInline();

		this.timerService.startTimer( this.model.endDate );

		const subs : Subscription = this.timerService.modelSubject.subscribe( x => {
			this.timer = x;

			if( !x.timerExpired )
				return;

			this.closeInline();
			subs.unsubscribe();
		} );
	}

	closeInline() : void {
		localStorage.setItem( 'giftInlineClosedAt', new Date().toString() );
		this.isHidden = true;
	}

	showInline() : void {
		this.isHidden = false;
	}
}