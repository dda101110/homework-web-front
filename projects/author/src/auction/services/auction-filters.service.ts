import { Injectable } from '@angular/core';
import { ReplaySubject } from 'rxjs';
import { AuctionFilterModel, AuctionService, ComplexityFilteringType, AuctionTab, WorkSubjectDirectionModel } from '../../api-service/api-service';
import { SubjectFilteringTypeEnum } from '../models/subject-filtering-type.enum';
import { LocalStorageFilterModel } from '../models/local-storage-filter.model';

@Injectable()
export class AuctionFiltersService {
	private filters : AuctionFilterModel = new AuctionFilterModel();
	subjectsFilteringType : SubjectFilteringTypeEnum = SubjectFilteringTypeEnum.byDirection;

	filtersSubject = new ReplaySubject<AuctionFilterModel>( 1 );
	filteringTypeSubject = new ReplaySubject<SubjectFilteringTypeEnum>( 1 );

	authorSubjects : WorkSubjectDirectionModel[] = [];

	toggleFavoritesTabCount = new ReplaySubject<boolean | null>( 1 );
	toggleNotInterestedTabCount = new ReplaySubject<AuctionTab | null>( 1 );
	toggleBidMadeTabCount = new ReplaySubject<boolean | null>( 1 );
	moveToBidsTabCount = new ReplaySubject<boolean | null>( 1 );

	refreshFilterEmitter = new ReplaySubject<boolean>( 1 );
	filtersLoaded = new ReplaySubject<boolean>( 1 );

	activeTabSubject = new ReplaySubject<AuctionTab>( 1 );

	subjectsLoaded = new ReplaySubject<boolean>( 1 );
	
	scrollTop = new ReplaySubject<boolean>( 1 );

	filtersRefreshing : boolean = false;

	refreshAndInitFilterEmitter = new ReplaySubject<boolean>( 1 );

	constructor( private apiService : AuctionService ) {
		this.apiService.getSubjects().subscribe( x => {
			let subj : number[] = [];
			x.value.forEach( x => x.groups.forEach( y => {
				subj = subj.concat( y.subjects.map( z => z.id ) );
			} ) );
			
			this.authorSubjects = x.value;

			this.tryLoadFilter( subj );

			this.subjectsLoaded.next( true );
		} );
	}

	setSubjects( val : WorkSubjectDirectionModel[] ) : void {
		this.filters.subjects = [];

		for( const direction of val )
		{
			for( const group of direction.groups )
			{
				this.filters.subjects.concat( group.subjects.map( x => x.id ) );
			}
		}
		
		this.saveFilter();
	}

	setSpot( val : boolean ) : void {
		this.filters.spotOnly = val;
		this.saveFilter();
	}

	setFilters( subjects : number[], spot : boolean, complexity : ComplexityFilteringType, search : string ) : void {
		switch( +this.subjectsFilteringType )
		{
			case SubjectFilteringTypeEnum.bySubject:
				this.filters.subjects = subjects;
				this.filters.subjectGroups = null;
				this.filters.subjectDirections = null;
				break;
			case SubjectFilteringTypeEnum.byGroup:
				this.filters.subjectGroups = subjects;
				this.filters.subjects = null;
				this.filters.subjectDirections = null;
				break;
			case SubjectFilteringTypeEnum.byDirection:
				this.filters.subjectDirections = subjects;
				this.filters.subjects = null;
				this.filters.subjectGroups = null;
				break;
		}

		this.filters.spotOnly = spot;
		this.filters.complexity = complexity;
		this.filters.searchText = search;
		
		this.saveFilter();
	}

	toggleSubject( ids : number[], checked : boolean ) : void {
		ids.forEach( val => {
			if( checked )
				this.filters.subjects.push( val );
			else
				this.filters.subjects.splice( this.filters.subjects.indexOf( val ), 1 );
		} );

		this.saveFilter();
	}

	toggleSubjectGroup( ids : number[] ) : void {
		this.filters.subjectGroups = ids;

		this.saveFilter();
	}

	toggleSubjectDirection( ids : number[] ) : void {
		this.filters.subjectDirections = ids;

		this.saveFilter();
	}

	changeSubjectFiltering( type : SubjectFilteringTypeEnum ) : void {
		this.subjectsFilteringType = type;
		const authorSubj : number[] = this.authorSubjects.flatMap( x => x.groups.flatMap( y => y.subjects ) ).map( x => x.id );

		switch( +this.subjectsFilteringType )
		{
			case SubjectFilteringTypeEnum.bySubject:
				this.filters.subjects = !this.filters.subjects ? authorSubj
					: ( this.filters.subjects.length > 0 ? this.filters.subjects.filter( x => authorSubj.indexOf( x ) >= 0 ) : null );
				this.filters.subjectGroups = null;
				this.filters.subjectDirections = null;
				break;
			case SubjectFilteringTypeEnum.byGroup:
				this.filters.subjectGroups = this.filters.subjectGroups ?? this.authorSubjects.flatMap( x => x.groups ).map( x => x.id );
				this.filters.subjects = null;
				this.filters.subjectDirections = null;
				break;
			case SubjectFilteringTypeEnum.byDirection:
				this.filters.subjectDirections = this.filters.subjectDirections ?? this.authorSubjects.map( x => x.id );
				this.filters.subjects = null;
				this.filters.subjectGroups = null;
				break;
		}
	}

	setSearchString( val : string ) : void {
		this.filters.searchText = val;
		this.saveFilter();
	}

	setComplexity( val : ComplexityFilteringType ) : void {
		this.filters.complexity = val;
		this.saveFilter();
	}

	saveFilter() : void {
		switch( +this.subjectsFilteringType )
		{
			case SubjectFilteringTypeEnum.bySubject:
				this.filters.subjectGroups = null;
				this.filters.subjectDirections = null;
				break;
			case SubjectFilteringTypeEnum.byGroup:
				this.filters.subjects = null;
				this.filters.subjectDirections = null;
				break;
			case SubjectFilteringTypeEnum.byDirection:
				this.filters.subjectGroups = null;
				this.filters.subjects = null;
				break;
		}

		this.filtersSubject.next( this.filters );
		this.filteringTypeSubject.next( this.subjectsFilteringType );
		
		const storageModel : LocalStorageFilterModel = new LocalStorageFilterModel();
		storageModel.filter = this.filters;
		storageModel.subjectFilteringType = this.subjectsFilteringType;

		localStorage.setItem( 'auctionFilter', JSON.stringify( storageModel ).toLowerCase() );
	}

	isCustomFilter() : boolean {
		const subjectsDefault : boolean = this.filters.subjects?.length === this.authorSubjects.flatMap( x => x.groups.flatMap( y => y.subjects ) ).length;

		return !subjectsDefault
			|| !( this.filters.searchText == null || this.filters.searchText == '' )
			|| this.filters.spotOnly;
	}

	private tryLoadFilter( authorSubjects : number[] ) : void {
		const value : string = localStorage.getItem( 'auctionFilter' );

		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		const storageFilter : any = JSON.parse( value );

		if( !storageFilter || !storageFilter.filter || !storageFilter.subjectfilteringtype )
		{
			this.filters = new AuctionFilterModel();
			this.filters.subjects = null;
			this.filters.subjectGroups = null;
			this.filters.subjectDirections = this.authorSubjects.map( x => x.id );

			this.subjectsFilteringType = SubjectFilteringTypeEnum.byDirection;
		}
		else
		{
			// eslint-disable-next-line @typescript-eslint/no-explicit-any
			const filter : any = storageFilter.filter;
			this.subjectsFilteringType = storageFilter.subjectfilteringtype;

			this.filters.page = filter.page;
			this.filters.searchText = '';
			this.filters.complexity = filter.complexity;
			this.filters.spotOnly = filter.spotonly;

			switch( +this.subjectsFilteringType )
			{
				case SubjectFilteringTypeEnum.bySubject:
					this.filters.subjects = !filter.subjects ? authorSubjects
						: ( filter.subjects.length > 0 ? filter.subjects.filter( x => authorSubjects.indexOf( x ) >= 0 ) : null );
					break;
				case SubjectFilteringTypeEnum.byGroup:
					this.filters.subjectGroups = filter.subjectgroups ?? this.authorSubjects.flatMap( x => x.groups ).map( x => x.id );
					break;
				case SubjectFilteringTypeEnum.byDirection:
					this.filters.subjectDirections = filter.subjectdirections ?? this.authorSubjects.map( x => x.id );
					break;
			}
			
			this.filters.tab = filter.tab;
		}
		
		this.filtersSubject.next( this.filters );
		this.filteringTypeSubject.next( this.subjectsFilteringType );
	}
}
