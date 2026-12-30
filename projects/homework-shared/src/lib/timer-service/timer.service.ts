import { Injectable } from '@angular/core';
import { ReplaySubject } from 'rxjs';
import { TimerModel } from './timer-model';

@Injectable()
export class TimerService {
	private timer : NodeJS.Timeout = null;
	private timeSpan : number;

	modelSubject : ReplaySubject<TimerModel> = new ReplaySubject( 0 );

	startTimer( end : Date ) : void {
		this.update( end );

		this.timer = setInterval( () => {
			this.update( end );
		}, 1000 );
	}

	stop() : void {
		clearInterval( this.timer );
	}

	private update( end : Date ) : void {
		const model : TimerModel = new TimerModel();

		const now : Date = new Date();
		const utcNow : number = now.getTime() + ( now.getTimezoneOffset() * 60000 );
		const hwTimezoneNow : Date = new Date( utcNow + ( 3600000 * 3 ) );

		this.timeSpan = end.getTime() - hwTimezoneNow.getTime();

		model.timerExpired = this.timeSpan <= 0;

		if( model.timerExpired )
		{
			this.modelSubject.next( model );
			return;
		}

		const days : number = Math.floor( this.timeSpan / ( 1000 * 60 * 60 * 24 ) );
		const hours : number = Math.floor( this.timeSpan / ( 1000 * 60 * 60 ) ) - ( days * 24 );
		const minutes : number = Math.floor( this.timeSpan / ( 1000 * 60 ) ) - ( days * 24 * 60 ) - ( hours * 60 );
		const seconds : number = Math.floor( this.timeSpan / 1000 ) - ( days * 24 * 60 * 60 ) - ( hours * 60 * 60 ) - ( minutes * 60 );

		model.days = this.formatDigits( days );
		model.hours = this.formatDigits( hours );
		model.minutes = this.formatDigits( minutes );
		model.seconds = this.formatDigits( seconds );

		this.modelSubject.next( model );
	}

	private formatDigits( value : number ) : string {
		return value.toLocaleString( 'en-US', {
			minimumIntegerDigits : 2,
			useGrouping : false
		} );
	}
}