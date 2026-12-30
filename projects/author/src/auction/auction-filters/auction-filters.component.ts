import { Component, ViewChild } from '@angular/core';
import { AuctionFiltersService } from '../services/auction-filters.service';
import { ComplexityFilteringType, AuctionTab, WorkSubjectDirectionModel } from '../../api-service/api-service';
import { Node, TreeComponent } from 'homework-shared';
import { NodeClickEvent } from 'homework-shared';
import { ReplaySubject } from 'rxjs';
import { IsDesktopService } from '../../../../homework-shared/src/lib/core/services/is-desktop-service';
import { SubjectFilteringTypeEnum } from '../models/subject-filtering-type.enum';

@Component( {
	selector : 'auction-filters',
	templateUrl : './auction-filters.html',
	styleUrls : [
		'./auction-filters.component.less',
		'../../shared/input.less'
	],
	standalone : false
} )
export class AuctionFiltersComponent {
	subjectFilteringTypeEnum = SubjectFilteringTypeEnum;
	subjectFiltering : SubjectFilteringTypeEnum = 1;
	subjectFilteringOptions : { label : string, value : string }[] = [];
	subjectFilteringString : string;
	subjectsHeader : string;

	isDesktop : boolean = true;
	@ViewChild( 'subjectTree' ) tree : TreeComponent;
	@ViewChild( 'groupTree' ) groupTree : TreeComponent;
	@ViewChild( 'directionTree' ) directionTree : TreeComponent;
	useSimpleTypes : boolean;

	subjectsModel = new ReplaySubject<WorkSubjectDirectionModel[]>( 1 );

	showSubmitButton : boolean = true;
	selectedGroups : number[] = [];
	subjectIds : number[] = [];

	subjectGroupIds : number[] = [];
	subjectDirectionIds : number[] = [];

	complexityValue : ComplexityFilteringType;
	complexityValueString : string;
	onlySpot : boolean = false;
	searchText : string;

	complexityOptions : { label : string, value : string }[] = [];

	initSubjects : WorkSubjectDirectionModel[];

	hideSubjects : boolean = true;

	refreshEnabled : boolean = false;

	constructor( private isDesktopService : IsDesktopService,
		private filtersService : AuctionFiltersService ) {
		this.isDesktopService.subjectIsDesktop.subscribe( x => {
			this.isDesktop = x;
		} );

		this.filtersService.refreshFilterEmitter.subscribe( () => {
			this.clear();
		} );

		this.filtersService.activeTabSubject.subscribe( x => {
			this.hideSubjects = x !== AuctionTab.InAuction;
		} );
	}

	ngOnInit() : void {
		this.complexityOptions = [
			{ label : 'Все', value : '0' },
			{ label : 'Простые типы', value : '1' },
			{ label : 'Сложные типы', value : '2' }
		];

		this.subjectFilteringOptions = [
			{ label : 'По предметам', value : '1' },
			{ label : 'По группе', value : '2' },
			{ label : 'По направлению', value : '3' }
		];

		this.updateSubjectHeader();
	}

	ngAfterViewInit() : void {
		this.filtersService.filtersSubject.subscribe( x => {
			if( !x )
				return;

			this.refreshEnabled = true;

			this.subjectIds = x.subjects;
			this.subjectGroupIds = x.subjectGroups;
			this.subjectDirectionIds = x.subjectDirections;
			this.searchText = x.searchText;
			this.onlySpot = x.spotOnly;
			this.complexityValue = x.complexity;
			this.complexityValueString = x.complexity?.toString() ?? ComplexityFilteringType.All.toString();

			this.initSubjects = this.filtersService.authorSubjects;
			this.updateSubjects( this.filtersService.authorSubjects );
			this.updateGroups( this.filtersService.authorSubjects );
			this.updateDirections( this.filtersService.authorSubjects );
		} );

		this.filtersService.filteringTypeSubject.subscribe( x => {
			this.changeSubjectFiltering( x, false );
		} );
	}

	onGroupClick( e : NodeClickEvent, groupNode : Node ) : void {
		if( e.value && !groupNode.open )
		{
			groupNode.open = true;
		}
		if( e.value )
		{
			if( this.selectedGroups.indexOf( groupNode.id, 0 ) == -1 )
				this.selectedGroups.push( groupNode.id );
		}
		else
		{
			this.removeElement( this.selectedGroups, groupNode.id );
		}

		for( const children of e.model.children )
		{
			children.checked = e.value;
			children.emitClick( false );
		}

		if( this.isDesktop )
			this.filtersService.toggleSubject( e.model.children.map( x => x.id ), e.value );
	}

	onSubjectClick( e : NodeClickEvent, groupNode : Node ) : void {
		if( e.isHumanClick )
		{
			this.updateGroupState( groupNode );
		}

		if( !this.isDesktop )
			return;

		if( !e.isHumanClick )
			return;

		const elementId : number = e.model.id;
		if( e.value )
		{
			this.filtersService.toggleSubject( [elementId], true );
		}
		else
		{
			this.filtersService.toggleSubject( [elementId], false );
		}
	}

	updateGroupState( groupNode : Node ) : void {
		let allSubjectSelected : boolean = true;
		let someSubjectSelected : boolean = false;
		for( const children of groupNode.children )
		{
			if( children.checked )
			{
				someSubjectSelected = true;
			} else
			{
				allSubjectSelected = false;
			}
		}

		if( allSubjectSelected )
		{
			groupNode.checked = true;
			groupNode.checkedPartially = false;
		}
		else if( someSubjectSelected )
		{
			groupNode.checked = false;
			groupNode.checkedPartially = true;
		} else
		{
			groupNode.checked = false;
			groupNode.checkedPartially = false;
		}

		if( allSubjectSelected || someSubjectSelected )
		{
			if( this.selectedGroups.indexOf( groupNode.id, 0 ) == -1 )
				this.selectedGroups.push( groupNode.id );
		}
		else
			this.removeElement( this.selectedGroups, groupNode.id );
	}

	removeElement( array : number[], workSubjectId : number ) : void {
		const index : number = array.indexOf( workSubjectId, 0 );
		if( index > -1 )
		{
			array.splice( index, 1 );
		}
	}

	errorMessage : string;

	showError( errorMessage : string ) : void {
		this.errorMessage = errorMessage;
		setTimeout( () => {
			this.errorMessage = null;
		}, 5000 );
	}

	changeComplexity( value : ComplexityFilteringType ) : void {
		this.complexityValue = value;
		this.complexityValueString = value.toString();

		if( !this.isDesktop )
			return;

		this.filtersService.setComplexity( this.complexityValue );
	}

	toggleOnlySpot() : void {
		this.onlySpot = !this.onlySpot;

		if( !this.isDesktop )
			return;

		this.filtersService.setSpot( this.onlySpot );
	}

	onSearchEnter() : void {
		if( !this.isDesktop )
			return;

		this.filtersService.setSearchString( this.searchText );
	}

	onSubmit() : void {
		let subj : number[] = [];

		switch( +this.subjectFiltering )
		{
			case SubjectFilteringTypeEnum.bySubject:
				this.tree.tree.forEach( x => {
					x.children.map( y => y.children ).forEach( z => {
						subj = subj.concat( z.filter( item => item.checked ).map( item => item.id ) );
					} );
				} );
				break;
			case SubjectFilteringTypeEnum.byGroup:
				this.groupTree.tree.forEach( x => {
					subj = subj.concat( x.children.filter( y => y.checked ).map( y => y.id ) );
				} );
				break;
			case SubjectFilteringTypeEnum.byDirection:
				subj = this.directionTree.tree.filter( x => x.checked ).map( x => x.id );
				break;
		}

		this.filtersService.changeSubjectFiltering( this.subjectFiltering );
		this.filtersService.setFilters( subj, this.onlySpot, this.complexityValue, this.searchText );
	}

	clear() : void {
		if( !this.refreshEnabled )
			return;

		if( this.tree == null )
			return;

		if( this.filtersService.filtersRefreshing )
			return;

		this.filtersService.filtersRefreshing = true;
		
		this.tree.tree = [];
		this.subjectIds = [];
		this.subjectGroupIds = [];
		this.subjectDirectionIds = [];

		this.onlySpot = false;
		this.searchText = null;
		this.complexityValue = ComplexityFilteringType.All;
		this.complexityValueString = ComplexityFilteringType.All.toString();

		let subj : number[] = [];
		subj = this.initSubjects.map( x => x.id );

		this.changeSubjectFiltering( SubjectFilteringTypeEnum.byDirection, false );

		this.filtersService.setFilters( subj, this.onlySpot, this.complexityValue, this.searchText );
		this.filtersService.scrollTop.next( true );
	}

	private updateSubjects( subjects : WorkSubjectDirectionModel[], allChecked : boolean = false ) : void {
		this.tree.tree = [];

		let groupId : number = 0;
		for( const direction of subjects )
		{
			if( direction.groups.filter( x => x.subjects.filter( y => y.isChecked ).length > 0 ).length === 0 )
				continue;

			const directionNode : Node = new Node();
			directionNode.text = direction.name;
			directionNode.hasCheckbox = false;
			directionNode.open = true;
			directionNode.className = 'subject-direction';
			this.tree.addNode( directionNode );

			for( const group of direction.groups )
			{
				if( group.subjects.filter( x => x.isChecked ).length === 0 )
					continue;

				const groupNode : Node = new Node();
				groupId++;
				groupNode.id = groupId;
				groupNode.text = group.name;
				groupNode.open = false;
				groupNode.disabled = false;
				groupNode.className = 'subject-group';
				groupNode.canChange = () => true;
				groupNode.click.subscribe( e => {
					this.onGroupClick( e, groupNode );
				} );

				directionNode.children.push( groupNode );

				for( const subject of group.subjects )
				{
					if( !subject.isChecked )
						continue;

					const subjectNode : Node = new Node();
					subjectNode.id = subject.id;
					subjectNode.text = subject.name;
					subjectNode.className = 'subject';
					subjectNode.checked = allChecked ||
						( this.subjectIds && this.subjectIds.indexOf( subjectNode.id ) > -1 );
					subjectNode.disabled = false;
					subjectNode.canChange = () => true;
					groupNode.children.push( subjectNode );

					subjectNode.click.subscribe( e => {
						this.onSubjectClick( e, groupNode );
					} );
				}

				this.updateGroupState( groupNode );
			}
		}

		this.filtersService.filtersLoaded.next( true );
		this.subjectsModel.next( subjects );
	}

	private updateGroups( subjects : WorkSubjectDirectionModel[], allChecked : boolean = false ) : void {
		this.groupTree.tree = [];

		for( const direction of subjects )
		{
			if( direction.groups.filter( x => x.subjects.filter( y => y.isChecked ).length > 0 ).length === 0 )
				continue;

			const directionNode : Node = new Node();
			directionNode.text = direction.name;
			directionNode.hasCheckbox = false;
			directionNode.open = true;
			directionNode.className = 'subject-direction';
			this.groupTree.addNode( directionNode );

			for( const group of direction.groups )
			{
				if( group.subjects.filter( x => x.isChecked ).length === 0 )
					continue;

				const groupNode : Node = new Node();
				groupNode.id = group.id;
				groupNode.text = group.name;
				groupNode.open = false;
				groupNode.disabled = false;
				groupNode.className = 'subject-group';
				groupNode.canChange = () => true;
				groupNode.checked = allChecked ||
					( this.subjectGroupIds && this.subjectGroupIds.indexOf( groupNode.id ) > -1 );
				groupNode.click.subscribe( () => {
					this.onGroupFilterClick();
				} );

				directionNode.children.push( groupNode );
			}
		}
	}

	private updateDirections( subjects : WorkSubjectDirectionModel[], allChecked : boolean = false ) : void {
		this.directionTree.tree = [];

		for( const direction of subjects )
		{
			if( direction.groups.filter( x => x.subjects.filter( y => y.isChecked ).length > 0 ).length === 0 )
				continue;

			const directionNode : Node = new Node();
			directionNode.id = direction.id;
			directionNode.text = direction.name;
			directionNode.hasCheckbox = true;
			directionNode.open = true;
			directionNode.className = 'subject-direction';
			directionNode.checked = allChecked ||
				( this.subjectDirectionIds && this.subjectDirectionIds.indexOf( directionNode.id ) > -1 );
			directionNode.click.subscribe( () => {
				this.onDirectionFilterClick();
			} );
			this.directionTree.addNode( directionNode );
		}
	}

	changeSubjectFiltering( value : SubjectFilteringTypeEnum, byHuman : boolean ) : void {
		if( this.subjectFiltering === value )
			return;

		this.subjectFiltering = value;
		this.subjectFilteringString = value.toString();

		this.updateSubjectHeader();

		this.filtersService.changeSubjectFiltering( value );

		if( !byHuman )
			return;

		this.updateSubjects( this.filtersService.authorSubjects, true );
		this.updateGroups( this.filtersService.authorSubjects, true );
		this.updateDirections( this.filtersService.authorSubjects, true );

		if( !this.isDesktop )
			return;

		this.filtersService.saveFilter();
	}

	private updateSubjectHeader() : void {
		switch( +this.subjectFiltering )
		{
			case SubjectFilteringTypeEnum.bySubject:
				this.subjectsHeader = 'Предметы';
				break;
			case SubjectFilteringTypeEnum.byGroup:
				this.subjectsHeader = 'Группы';
				break;
			case SubjectFilteringTypeEnum.byDirection:
				this.subjectsHeader = 'Направления';
				break;
		}
	}

	onGroupFilterClick() : void {
		if( !this.isDesktop )
			return;

		let groups : number[] = [];

		this.groupTree.tree.forEach( x => {
			groups = groups.concat( x.children.filter( y => y.checked ).map( y => y.id ) );
		} );

		this.filtersService.toggleSubjectGroup( groups );	
	}

	onDirectionFilterClick() : void {
		if( !this.isDesktop )
			return;

		const directions : number[] = this.directionTree.tree.filter( x => x.checked ).map( x => x.id );

		this.filtersService.toggleSubjectDirection( directions );	
	}
}