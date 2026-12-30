import { Component, Input } from '@angular/core';
import { CommentModel } from '../../../api-service/api-service';

@Component( {
	selector : 'comment',
	templateUrl : './comment.component.html',
	styleUrls : ['./comment.component.less'],
	standalone : false
} )
export class CommentComponent {
	@Input() model : CommentModel = new CommentModel();
}
