import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { Node, NodeClickEvent } from './node';
import { CheckboxComponent } from '../checkbox/checkbox';
import { animate, state, style, transition, trigger } from '@angular/animations';


@Component( {
	selector : 'node',
	templateUrl : './node.component.html',
	styleUrls : ['./node.component.less'],
	animations : [
		trigger( 'slideVertical', [
			state( '*', style( {
				height : 0
			} ) ),
			state( 'show', style( {
				height : '*'
			} ) ),
			transition( '* => *', [animate( '400ms cubic-bezier(0.25, 0.8, 0.25, 1)' )] )
		] )
	],
	standalone : false
} )
export class NodeComponent implements OnInit {
	@Input() node : Node;
	lazyRendered : boolean = false;
	@ViewChild( 'checkbox' ) checkbox : CheckboxComponent;
	ngOnInit() : void {
		this.lazyRendered = this.node.open;
	}

	toggleValue() : void {
		if( this.node.canChange
			&& !this.node.canChange() ) {
			this.checkbox.checked = !this.checkbox.checked;
			return;
		}

		this.node.checked = !this.node.checked;
		const model : NodeClickEvent = new NodeClickEvent();
		model.component = this;
		model.model = this.node;
		model.value = this.node.checked;
		this.node.click.emit( model );
	}

	toggleChildrens() : void {
		this.node.open = !this.node.open;

		if( this.node.open && !this.lazyRendered ) {
			this.lazyRendered = true;
		}
	}

	addNode( node : Node ) : void {
		this.node.children.push( node );
	}
}
