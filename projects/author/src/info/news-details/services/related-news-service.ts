import { Injectable } from '@angular/core';
import { ReplaySubject } from 'rxjs';
import { RelatedNewsModel } from '../../../api-service/api-service';

@Injectable()
export class RelatedNewsService {
	public relatedNews = new ReplaySubject<RelatedNewsModel[]>( 1 );
}