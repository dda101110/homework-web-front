import { Injectable } from '@angular/core';
import { ReplaySubject } from 'rxjs';
import { FaqSectionModel } from '../../../api-service/api-service';

@Injectable()
export class FaqCacheService {
	sectionsSubjects = new ReplaySubject<FaqSectionModel[]>( 1 );
}