import { Component, HostListener, Input, OnInit } from '@angular/core';
import { BonusModel } from '../../../api-service/api-service';
import { GlobalEventService } from 'homework-shared';
import { NgModule } from '@angular/core';
import { SvgModule } from '../../../svg/svg.module';
import { CommonModule } from '@angular/common';

@Component( {
	selector : 'bonus-card',
	templateUrl : './bonus-card.html',
	styleUrls : ['./bonus-card.component.less'],
	standalone : false
} )
export class BonusCardComponent implements OnInit {
	@Input() Model : BonusModel;
	@Input() parentId : string;
	@Input() showAccept : boolean = false;
	
	displayableWorkTypesCount : number = 5;
	infoColor : string = '5333B6';

	constructor( private eventService : GlobalEventService ) {
	}

	showWorkTypesPopup() : void {
		this.eventService.trigger( 'showWorkTypesPopupFor' + this.parentId, this.Model );	
	}

	displayedItems : string[];

	ngOnInit() : void {
		this.adjustItems();
	}

	@HostListener( 'window:resize' )
	onResize() : void {
		this.adjustItems();
	}

	adjustItems() : void {
		const minWidthToDisplayAllWorkTypes : number = 450;
		const maxRows : number = 2;
		const cardFullWidth : number = document.getElementsByClassName( 'bonus-card' )[0].clientWidth;
		
		const containerWidth : number = document.body.clientWidth - cardFullWidth == 0
			? cardFullWidth - 100
			: cardFullWidth - 50;
		
		this.displayedItems = this.Model.availableWorkTypes.slice( 0, this.displayableWorkTypesCount );

		if( containerWidth < minWidthToDisplayAllWorkTypes ) {
			while( this.getRowCount( containerWidth ) > maxRows ) {
				this.removeLongestWord();
			}
		}
	}

	accept() : void {
		this.eventService.trigger( 'selectBonus', this.Model );	
	}
 
	getRowCount( containerWidth : number ) : number {

		const isDisplayedItemsLessThanAllWorkTypes : boolean = this.displayedItems.length < this.Model.availableWorkTypes.length;

		const totalSymbols : number = this.displayedItems.reduce( ( total, item ) => total + item.length, 0 );

		const displayedSymbolsCount : number = isDisplayedItemsLessThanAllWorkTypes
			? totalSymbols + 10
			: totalSymbols;

		const displayedItemsCount : number = isDisplayedItemsLessThanAllWorkTypes
			? this.displayedItems.length + 1
			: this.displayedItems.length;

		const pixelsPerSymbol : number = 7;

		const approximateWidthInPixelsPerItem : number = displayedSymbolsCount / displayedItemsCount * pixelsPerSymbol;

		const itemsPerRow : number = Math.floor( containerWidth / approximateWidthInPixelsPerItem );
		return Math.ceil( displayedItemsCount / itemsPerRow );
	}
 
	removeLongestWord() : void {
		let longestIndex : number = 0;

		for( let i : number = 1; i < this.displayedItems.length; i++ ) {
			if( this.displayedItems[i].length > this.displayedItems[longestIndex].length ) {
				longestIndex = i;
			}
		}

		this.displayedItems.splice( longestIndex, 1 );
	}
}

@NgModule( {
	imports : [ SvgModule, CommonModule ],
	exports : [BonusCardComponent],
	declarations : [BonusCardComponent]
} )
export class BonusCardModule { }
