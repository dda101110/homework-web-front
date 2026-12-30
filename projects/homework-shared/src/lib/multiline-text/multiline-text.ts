import { CommonModule } from '@angular/common';
import { Component, NgModule, Input } from '@angular/core';

@Component( {
    selector: 'multiline-text',
    template: `
	<div [ngClass]="styleClass" class="multiline-text" [innerHTML]="showMessage( val )"></div>`,
    styleUrls: ['./multiline-text.less'],
    standalone: false
} )

export class MultilineTextComponent {
	@Input() val = '';
	@Input() styleClass = '';

	showMessage( val: string ): string {
		return val?.replaceAll( "\r\n", '<br/>' )?.replaceAll( '\n', '<br/>' );
	}
}


@NgModule( {
	imports: [ CommonModule ],
	exports: [ MultilineTextComponent ],
	declarations: [ MultilineTextComponent ]
} )
export class MultilineTextModule { }
