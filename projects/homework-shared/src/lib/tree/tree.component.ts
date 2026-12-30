import { CommonModule } from '@angular/common';
import { Component, NgModule } from '@angular/core';
import { NodeComponent } from './node.component';
import { Node } from './node';
import { CheckboxModule } from '../checkbox/checkbox';

@Component( {
	selector : 'tree',
	templateUrl : './tree.component.html',
	standalone : false
} )
export class TreeComponent {
	tree : Node[] = [];

	addNode( node : Node ) : void {
		this.tree.push( node );
	}
}

@NgModule( {
	imports : [ CommonModule, CheckboxModule ],
	exports : [ TreeComponent, NodeComponent ],
	declarations : [ TreeComponent, NodeComponent ]
} )
export class TreeModule { }