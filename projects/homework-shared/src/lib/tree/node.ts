import { EventEmitter } from '@angular/core';
import { NodeComponent } from './node.component';

export class NodeClickEvent {
	component : NodeComponent;
	model : Node;
	value : boolean;
	isHumanClick : boolean = true;
}

export class Node {
	children : Node[] = [];
	id : number;
	text : string;
	checked : boolean = false;
	checkedPartially : boolean;
	hasCheckbox : boolean = true;
	disabled : boolean = false;
	className : string = '';

	private _open : boolean = true;
	get open() : boolean {
		return this._open;
	}
	set open( value : boolean ) {
		this._open = value;

		if( value )
			this.wasOpen = true;
	}

	wasOpen : boolean = false;
	click : EventEmitter<NodeClickEvent> = new EventEmitter();

	emitClick( isHumanClick : boolean ) : void {
		const model: NodeClickEvent = new NodeClickEvent();
		model.model = this;
		model.value = this.checked;
		model.isHumanClick = isHumanClick;
		this.click.emit( model );
	}

	public canChange : () => boolean;
}