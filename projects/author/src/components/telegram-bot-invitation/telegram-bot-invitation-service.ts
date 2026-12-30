import { Injectable } from '@angular/core';
import { Observable, ReplaySubject } from 'rxjs';
import { AuthorStatus, RootService, TelegramBotInvitationModel } from '../../api-service/api-service';
import { AppCacheService } from '../../app/services/app-cache-service';

@Injectable()
export class TgBotInvitationService {
	private load : boolean = false;
	private _model = new ReplaySubject<TelegramBotInvitationModel>( 1 );
	userActive : boolean = false;

	constructor( private rootService : RootService, private appCache : AppCacheService ) {
		this.appCache.status.subscribe( x => {
			this.userActive = x != null && x != undefined && x !== AuthorStatus.EnteredEmail;
		} );
	}	

	get model() : Observable<TelegramBotInvitationModel> {
		if( !this.userActive )
			return this._model;

		if( !this.load ) {
			this.load = true;
			this.rootService.getTelegramBotInvitationModel().subscribe( model => {
				this._model.next( model.value );
			} );
		}
		return this._model;
	}
}
