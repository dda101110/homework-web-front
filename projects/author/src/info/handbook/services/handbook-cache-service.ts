import { Injectable } from '@angular/core';
import { ReplaySubject } from 'rxjs';
import { HandbookModel } from '../../../api-service/api-service';

@Injectable()
export class HandbookCacheService {
	public modelSubject = new ReplaySubject<HandbookModel>( 1 );
}