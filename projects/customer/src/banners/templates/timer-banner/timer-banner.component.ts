import { Component, ComponentRef, Input, OnInit, ViewChild, ViewContainerRef } from '@angular/core';
import { Router } from '@angular/router';
import { BannerModel } from '../../../api-service/api-service';
import { HomeworkPopupComponent } from '../../homework-popup/homework-popup.component';
import { TimerService } from '../../../../../homework-shared/src/lib/timer-service/timer.service';
import { TimerModel } from '../../../../../homework-shared/src/lib/timer-service/timer-model';
import { Subscription } from 'rxjs';

@Component( {
	selector : 'timer-banner',
	templateUrl : './timer-banner.html',
	styleUrls : ['./timer-banner.component.less'],
	providers : [TimerService],
	standalone : false
} )
export class TimerBannerComponent implements OnInit {
	timer : TimerModel = new TimerModel();

	@Input() Model : BannerModel;
	@Input() RootCss : string;

	constructor( private router : Router,
		private timerService : TimerService ) {
		const subs : Subscription = this.timerService.modelSubject.subscribe( x => {
			this.timer = x;

			if( !x.timerExpired )
				return;

			subs.unsubscribe();
		} );
	}

	ngOnInit() : void {
		this.timerService.startTimer( this.Model.timerDate );
	}

	@ViewChild( 'bonusContainer', { read : ViewContainerRef } ) container;
	componentRef : ComponentRef<HomeworkPopupComponent>;

	onClick() : boolean {
		if( this.Model.controlLink == 'open-hw-popup' ) {
			this.showHomeworkPopup();
			return false;
		}

		if( this.Model.controlLink &&
			this.Model.controlLink.startsWith( 'http' ) ) {
			window.location.href = this.Model.controlLink;
		}
		else {
			this.router.navigateByUrl( this.Model.controlLink );
		}
		return false;
	}

	showHomeworkPopup() : void {
		if( this.componentRef == null ) {
			this.componentRef = this.container.createComponent( HomeworkPopupComponent );
		}
		this.componentRef.instance.displayPopup = true;
	}
}
