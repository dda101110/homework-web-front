import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { RootService } from '../../api-service/api-service';
import { AppCacheService } from '../../app/services/app-cache-service';
import { ReplaySubject } from 'rxjs';

@Injectable()
export class OnBoardingService {
	private doneStep : number = 0;
	subjectStepNumber = new ReplaySubject<number>( 1 );
	subjectDoneStepNumber = new BehaviorSubject( 0 );

	constructor( private rootService : RootService,
		private appCacheService : AppCacheService ) {
		this.appCacheService.demoInlineMode.subscribe( x => {
			this.doneStep = x.passedStepsOnboarding;
			this.subjectDoneStepNumber.next( x.passedStepsOnboarding );
		} );
	}

	changeStep( val : number ) : void {
		this.subjectStepNumber.next( val );
	}

	passedStep( step : number ) : void {
		if( this.doneStep < step )
		{
			this.rootService.onboardingSteps( step ).subscribe( x => {
				this.subjectDoneStepNumber.next( x.value );
			} );
		}
	}

	updateDemoInline() : void {
		this.rootService.getDemoInlineModel().subscribe( model => {
			this.appCacheService.setDemoInlineModel( model.value );
		} );
	}
}