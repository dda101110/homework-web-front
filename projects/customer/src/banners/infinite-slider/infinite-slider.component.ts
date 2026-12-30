import { animate, AnimationBuilder, AnimationFactory, AnimationPlayer, style } from '@angular/animations';
import { Component, ElementRef, HostListener, Input, OnInit, ViewChild } from '@angular/core';
import { BannerModel } from '../../api-service/api-service';
import { CommonConsts } from '../../core/common-consts';
import { BannerPlace } from '../banner/BannerPlace.enum';
import { PageBannerService } from '../services/page-banner-service';

@Component( {
	selector : 'infinite-slider',
	templateUrl : './infinite-slider.html',
	styleUrls : ['./infinite-slider.component.less'],
	standalone : false
} )
export class InfiniteSliderComponent implements OnInit {

	banners : BannerModel[];
	items : BannerModel[];
	showButtons : boolean = true;
	bannerPlace : BannerPlace = BannerPlace.RightColumnDesktop;
	private currentSlide = 0;
	private itemWidth : number = 335;
	private maxItemAtScreen = 0;

	constructor( private bannersService : PageBannerService, private builder : AnimationBuilder ) { }

	ngOnInit() : void {
		this.bannersService.banners.subscribe( x => {
			this.banners = x.banners;
			this.items = x.banners;
			this.showButtons = this.banners.length >= this.maxItemAtScreen - 1;
		} );
	}

	prev() : void {
		if( this.currentSlide == 0 )
		{
			let arr : BannerModel[] = this.items.slice();
			const last : BannerModel = arr.pop();
			arr = [last].concat( arr );
			this.banners = arr;
			this.items = arr;
			this.currentSlide++;
			this.transitionCarousel( 0 );
		}

		this.currentSlide =
			( this.currentSlide - 1 + this.items.length ) % this.items.length;
		this.transitionCarousel( null );
	}

	next() : void {
		if( this.currentSlide > 0
			&& this.currentSlide + this.maxItemAtScreen >= this.items.length ) {
			let arr : BannerModel[] = this.items.slice();
			const first : BannerModel = arr.shift();
			arr = arr.concat( [first] );
			this.banners = arr;
			this.items = arr;
			this.currentSlide--;
			this.transitionCarousel( 0 );
		}
		this.currentSlide = ( this.currentSlide + 1 ) % this.items.length;
		this.transitionCarousel( null );
	}

	transitionCarousel( time : number ) : void {
		const offset : number = this.currentSlide * this.itemWidth;
		const myAnimation : AnimationFactory = this.buildAnimation( offset, time );
		this.player = myAnimation.create( this.carousel.nativeElement );
		this.player.play();
	}

	@ViewChild( 'carousel' ) private carousel : ElementRef;
	private player : AnimationPlayer;
	@Input() timing = '250ms ease-in';

	private buildAnimation( offset : number, time : number ) : AnimationFactory {
		return this.builder.build( [
			animate( time == null ? this.timing : 0, style( { transform : `translateX(-${ offset }px)` } ) )
		] );
	}

	@HostListener( 'window:resize' )
	onResize() : void {
		this.reSizeCarousel();
	}
	
	reSizeCarousel() : void {
		const isDesktop : boolean = window.innerWidth >= CommonConsts.desktopMinWith;
		if( isDesktop ) {
			this.bannerPlace = BannerPlace.RightColumnDesktop;
			this.itemWidth = 335;
		}
		else {
			this.bannerPlace = BannerPlace.MobileSlider;
			this.itemWidth = 208;
		}

		const carouselWidth : number = this.carousel.nativeElement.getBoundingClientRect().width;
		this.maxItemAtScreen = Math.round( carouselWidth / this.itemWidth );
		this.transitionCarousel( null );
	}

	ngAfterViewInit() : void {
		setTimeout( () => {
			this.reSizeCarousel();
		}, 1 );
	}
}
