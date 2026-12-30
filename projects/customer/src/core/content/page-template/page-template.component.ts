/* eslint-disable @typescript-eslint/no-explicit-any */
import { AfterViewInit, Component, ComponentRef, Input, Type, ViewChild, ViewContainerRef } from '@angular/core';
import { BannerModel } from '../../../api-service/api-service';
import { BannerComponent } from '../../../banners/banner/banner.component';
import { PageBannerService } from '../../../banners/services/page-banner-service';
import { ComponentData } from '../../../../../homework-shared/src/lib/core/component-data.model';
import { AppCacheService } from 'projects/customer/src/app/services/app-cache-service';
import { IsDesktopService } from '../../../../../homework-shared/src/lib/core/services/is-desktop-service';

@Component( {
	selector : 'page-template',
	templateUrl : './page-template.html',
	styleUrls : ['./page-template.component.less'],
	standalone : false
} )
export class PageTemplateComponent implements AfterViewInit {
	@Input() public loadBanners : boolean = true;
	@Input() public showRightColumn : boolean = true;

	@Input() public leftColumnBlocksForDesktop : Array<ComponentData> = [];
	@Input() public topRightColumnBlocksForDesktop : Array<ComponentData> = [];
	@Input() public rightColumnBlocksForDesktop : Array<ComponentData> = [];
	@Input() public blocksForMobile : Array<ComponentData> = [];

	private renderedComponents : Array<ComponentRef<any>> = [];

	isDesktop : boolean = false;
	isIosMobileApp : boolean;

	@ViewChild( 'bannersColumn', { read : ViewContainerRef } ) bannersColumn : ViewContainerRef;

	@ViewChild( 'leftColumnContainer', { read : ViewContainerRef } ) private leftColumnContainer : ViewContainerRef;
	@ViewChild( 'topRightColumnContainer', { read : ViewContainerRef } ) private topRightColumnContainer : ViewContainerRef;
	@ViewChild( 'rightColumnContainer', { read : ViewContainerRef } ) private rightColumnContainer : ViewContainerRef;
	@ViewChild( 'mobileContainer', { read : ViewContainerRef } ) private mobileContainer : ViewContainerRef;

	banners : BannerModel[];
	constructor( private pageBannerService : PageBannerService, private appCache : AppCacheService, private isDesktopService : IsDesktopService ) {
	}

	ngAfterViewInit() : void {
		this.isDesktopService.subjectIsDesktop.subscribe( x => {
			this.isDesktop = x;

			this.swapComponents( this.isDesktop );
		} );

		this.isDesktop = this.isDesktopService.subjectIsDesktop.value;

		this.appCache.isIosMobileApp.subscribe( x => {
			this.isIosMobileApp = x;
		} );

		this.initComponents( this.isDesktop );

		if( this.loadBanners && !this.isIosMobileApp )
		{
			this.pageBannerService.updateBanners();
			this.fillBannersData();
		}
	}

	public clearPage() : void {
		this.mobileContainer.clear();
		this.leftColumnContainer.clear();
		this.topRightColumnContainer.clear();
		this.rightColumnContainer.clear();
		this.renderedComponents = [];
	}

	public initComponents( toDesktop : boolean ) : void {
		if( toDesktop )
		{
			this.leftColumnBlocksForDesktop.forEach( x => {
				this.initDynamicComponent( this.leftColumnContainer, x );
			} );
			this.topRightColumnBlocksForDesktop.forEach( x => {
				this.initDynamicComponent( this.topRightColumnContainer, x );
			} );
			this.rightColumnBlocksForDesktop.forEach( x => {
				this.initDynamicComponent( this.rightColumnContainer, x );
			} );
		}
		else
		{
			this.blocksForMobile.forEach( x => {
				this.initDynamicComponent( this.mobileContainer, x );
			} );
		}
	}

	public swapComponents( toDesktop : boolean ) : void {
		this.initComponents( toDesktop );

		if( toDesktop )
		{
			this.leftColumnBlocksForDesktop.forEach( x => {
				this.swap( x.ComponentType, this.mobileContainer, this.leftColumnContainer, x.Model );
			} );
			this.topRightColumnBlocksForDesktop.forEach( x => {
				this.swap( x.ComponentType, this.mobileContainer, this.topRightColumnContainer, x.Model );
			} );
			this.rightColumnBlocksForDesktop.forEach( x => {
				this.swap( x.ComponentType, this.mobileContainer, this.rightColumnContainer, x.Model );
			} );
		}
		else
		{
			this.blocksForMobile.forEach( x => {
				if( this.leftColumnBlocksForDesktop.some( y => y.ComponentType == x.ComponentType ) )
					this.swap( x.ComponentType, this.leftColumnContainer, this.mobileContainer, x.Model );
				else if( this.topRightColumnBlocksForDesktop.some( y => y.ComponentType == x.ComponentType ) )
					this.swap( x.ComponentType, this.topRightColumnContainer, this.mobileContainer, x.Model );
				else if( this.rightColumnBlocksForDesktop.some( y => y.ComponentType == x.ComponentType ) )
					this.swap( x.ComponentType, this.rightColumnContainer, this.mobileContainer, x.Model );
				else if( this.blocksForMobile.indexOf( this.blocksForMobile.find( y => y == x ) ) != this.mobileContainer.indexOf( this.renderedComponents.find( y => y.componentType == x.ComponentType ).hostView ) )
					this.move( x.ComponentType, this.mobileContainer, this.mobileContainer, x.Model, this.renderedComponents.find( y => y.componentType == x.ComponentType ) );
			} );
		}
	}

	private swap( type : Type<any>, from : ViewContainerRef, to : ViewContainerRef, model : any ) : void {
		const component : ComponentRef<any> = this.renderedComponents.find( x => x.componentType == type && x.instance.Model == model );
		
		if( !component )
			return;

		if( from == to )
			return;

		this.move( type, from, to, model, component );
	}

	private move( type : Type<any>, from : ViewContainerRef, to : ViewContainerRef, model : any, component : ComponentRef<any> ) : void {
		const index : number = from.indexOf( component.hostView );

		if( index < 0 )
			return;

		from.detach( index );
		to.insert( component.hostView );
	}

	private initDynamicComponent( container : ViewContainerRef, component : ComponentData ) : void {
		if( this.renderedComponents.some( x => x.componentType == component.ComponentType && x.instance.Model == component.Model ) )
			return;

		const created : ComponentRef<any> = container.createComponent( component.ComponentType );
		created.instance.Model = component.Model;
		created.changeDetectorRef.detectChanges();

		this.renderedComponents.push( created );
	}

	fillBannersData() : void {
		this.pageBannerService.banners.subscribe( x => {
			this.createBannersCards( x.banners );
		} );
	}

	createBannersCards( banners : BannerModel[] ) : ComponentData[] {
		const bannersCards : ComponentData[] = [];
		this.bannersColumn.clear();

		banners.forEach( x => {
			const container : ComponentRef<BannerComponent> = this.bannersColumn.createComponent( BannerComponent );
			container.instance.Model = x;
			container.changeDetectorRef.detectChanges();
		} );
		return bannersCards;
	}
}
