import { Component, Type, ViewChild } from '@angular/core';
import { PageTemplateComponent } from './page-template.component';
import { ComponentData } from '../../../../../homework-shared/src/lib/core/component-data.model';

@Component( {
	template : '',
	standalone : false
} )
export class BasePageComponent {
	public leftColumnBlocksForDesktop : Array<ComponentData> = [];
	public rightColumnBlocksForDesktop : Array<ComponentData> = [];
	public blocksForMobile : Array<ComponentData> = [];

	@ViewChild( 'pageTemplate' ) pageTemplate : PageTemplateComponent;

	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	addOnceComponents( leftColumnTypes : Array<Type<any>>, rightColumnType : Type<any>, mobileColumnTypes : Array<Type<any>> ) : void {
		leftColumnTypes.forEach( leftColumnType => {
			this.leftColumnBlocksForDesktop = this.leftColumnBlocksForDesktop.concat( new ComponentData( leftColumnType ) );
		} );
		if( rightColumnType ) {
			this.rightColumnBlocksForDesktop = this.rightColumnBlocksForDesktop.concat( new ComponentData( rightColumnType ) );
		}
		mobileColumnTypes.forEach( mobileColumnType => {
			this.blocksForMobile = this.blocksForMobile.concat( new ComponentData( mobileColumnType ) );
		} );

		setTimeout( () => {
			this.pageTemplate.initComponents( this.pageTemplate.isDesktop );
		}, 0 );
	}
}
