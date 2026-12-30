import { Injectable } from '@angular/core';
import { AuthorTargetedEventGroup } from '../../api-service/api-service';

@Injectable( {
	providedIn : 'root'
} )
export class DashboardContentService {
	getEventGroupName( val : AuthorTargetedEventGroup ) : string {
		switch( val )
		{
			case AuthorTargetedEventGroup.News:
				return 'Новости';
			case AuthorTargetedEventGroup.Orders:
				return 'Заказы';
			default:
				return 'Сообщения';
		}
	}
}
