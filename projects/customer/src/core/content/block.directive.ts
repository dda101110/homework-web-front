import { Directive, ViewContainerRef } from '@angular/core';

@Directive( {
	selector : '[contentBlock]',
	standalone : false
} )

export class BlockDirective {
	constructor( public viewContainerRef : ViewContainerRef ) { }
}
