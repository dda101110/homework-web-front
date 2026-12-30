import { Component, Input, ViewChild } from '@angular/core';
import { AuctionSettingsModel, AuctionSettingsPostModel, AuctionWorkTypeGroupType, ChangeWorkTypeModel, ProfileAuctionSettingService } from '../../../api-service/api-service';
import { GlobalEventService, NodeClickEvent, PreventDoubleSubmitEvent, Subscriber } from 'homework-shared';
import { TreeComponent } from 'homework-shared';
import { Node } from 'homework-shared';
import { ReplaySubject } from 'rxjs';

@Component( {
	selector : 'auction-settings',
	templateUrl : './auction-settings-page.component.html',
	styleUrls : [
		'./auction-settings-page.component.less'
	],
	standalone : false
} )
export class AuctionSettingsPageComponent {
	@ViewChild( 'subjectTree' ) tree : TreeComponent;
	useSimpleTypes : boolean;
	postModel : AuctionSettingsPostModel = new AuctionSettingsPostModel();
	modelSubject = new ReplaySubject<AuctionSettingsModel>( 1 );
	@Input() showSubmitButton : boolean = true;
	@Input() selectAllGroups : boolean = false;
	canEditWorkSubjects : boolean = true;
	canEditWorktypes : boolean = true;
	canChooseDissTypes : boolean = true;
	canChooseDiplomTypes : boolean = true;
	selectedDirections : number[] = [];
	saveAuctionSubscription : Subscriber;
	hasDissWorkTypes : boolean = false;
	hasDiplomWorkTypes : boolean = false;
	hasSimpleWorkTypes : boolean = false;
	constructor( private apiService : ProfileAuctionSettingService,
		private eventService : GlobalEventService ) {
		this.postModel.addWorkSubjects = [];
		this.postModel.deleteWorkSubjects = [];

		this.apiService.getWorkSubjects().subscribe( model => {
			this.modelSubject.next( model.value );
			this.hasDissWorkTypes = model.value.hasDissWorkTypes;
			this.hasDiplomWorkTypes = model.value.hasDiplomWorkTypes;
			this.hasSimpleWorkTypes = model.value.hasSimpleWorkTypes;
			this.canEditWorkSubjects = model.value.canEditWorkSubjects;
			this.canEditWorktypes = model.value.canEditWorktypes;
			this.canChooseDissTypes = model.value.canChooseDissTypes;
			this.canChooseDiplomTypes = model.value.canChooseDiplomTypes;

			if( this.selectAllGroups ) {
				this.hasDissWorkTypes = 
				this.hasDiplomWorkTypes = 
				this.hasSimpleWorkTypes = true;
			}
		} );

		this.saveAuctionSubscription = this.eventService.subscribe( 'save-auction-settings', () => {
			this.onSubmit( null );
		} );
	}	
	
	ngAfterViewInit() : void {

		this.modelSubject.subscribe( model => {
			const disableTree : boolean = !model.canEditWorkSubjects;
			let groupId : number = 0;
			for( const direction of model.workSubjects ) {
				const directionNode : Node = new Node();
				directionNode.id = direction.id;
				directionNode.text = direction.name;
				directionNode.hasCheckbox = false;
				directionNode.open = false;
				directionNode.className = 'subject-direction';
				this.tree.addNode( directionNode );
				
				for( const group of direction.groups ) {
					const groupNode : Node = new Node();
					groupId++;
					groupNode.id = groupId;
					groupNode.text = group.name;
					groupNode.open = false;
					groupNode.disabled = disableTree;
					groupNode.className = 'subject-group';
					groupNode['directionId'] = directionNode.id;
					groupNode.canChange = () => {
						return this.canChooseDirection( directionNode );
					};
					groupNode.click.subscribe( e => {
						this.onGroupClick( e, groupNode );
					} );
					
					directionNode.children.push( groupNode );
					
					for( const subject of group.subjects ) {
						const subjectNode : Node = new Node();
						subjectNode.id = subject.id;
						subjectNode.text = subject.name;
						subjectNode.className = 'subject';
						subjectNode.checked = subject.isChecked;
						subjectNode.disabled = disableTree;
						subjectNode['directionId'] = directionNode.id;
						subjectNode.canChange = () => {
							return this.canChooseDirection( directionNode );
						};
						groupNode.children.push( subjectNode );
						
						subjectNode.click.subscribe( e => {
							this.onSubjectClick( e, groupNode );
						} );
					}

					this.updateGroupState( groupNode );
				}
			}
		} );
	}

	onGroupClick( e : NodeClickEvent, groupNode : Node ) : void {
		if( e.value ) {
			const directionNode : Node = this.findDirectionNode( groupNode );
			if( this.selectedDirections.indexOf( directionNode.id ) === -1
				&& this.selectedDirections.length >= 3 ) {
				e.model.checked = false;
				this.showError( 'Можно выбрать предметы максимум из трех направлений' );
				return;
			}
		}

		if( e.value && !groupNode.open ) {
			groupNode.open = true;
		}

		for( const children of e.model.children ) {
			children.checked = e.value;
			children.emitClick( true );
		}

		this.updateGroupState( groupNode );
	}

	onSubjectClick( e : NodeClickEvent, groupNode : Node ) : void {
		const directionId : number = groupNode['directionId'];
		
		if( e.value && !this.selectedDirections.includes( directionId ) ) {
			if( this.selectedDirections.length >= 3 ) {
				e.model.checked = false;
				this.showError( 'Можно выбрать предметы максимум из трех направлений' );
				return;
			}
		}

		const elementId : number = e.model.id;

		if( e.value ) {
			this.removeElement( this.postModel.deleteWorkSubjects, elementId );
			this.postModel.addWorkSubjects.push( elementId );
		}
		else {
			this.removeElement( this.postModel.addWorkSubjects, elementId );
			this.postModel.deleteWorkSubjects.push( elementId );
		}

		if( e.isHumanClick ) {
			this.updateGroupState( groupNode );
		}
	}

	canChooseDirection( directionNode : Node ) : boolean {
		if( this.selectedDirections.includes( directionNode.id ) ) {
			return true;
		}

		if( this.selectedDirections.length < 3 ) {
			return true;
		}

		this.showError( 'Можно выбрать предметы максимум из трех направлений' );

		return false;
	}

	findDirectionNode( groupNode : Node ) : Node {
		for( const direction of this.tree.tree ) {
			if( direction.children.indexOf( groupNode ) > -1 )
				return direction;
		}
		return null;
	}

	updateGroupState( groupNode : Node ) : void {
		let allSubjectSelected : boolean = true;
		let someSubjectSelected : boolean = false;
		for( const children of groupNode.children ) {
			if( children.checked ) {
				someSubjectSelected = true;
			} else {
				allSubjectSelected = false;
			}
		}

		if( allSubjectSelected ) {
			groupNode.checked = true;
			groupNode.checkedPartially = false;
		}
		else if( someSubjectSelected ) {
			groupNode.checked = false;
			groupNode.checkedPartially = true;
		} else {
			groupNode.checked = false;
			groupNode.checkedPartially = false;
		}

		this.recalculateDirections();
	}

	recalculateDirections() : void {
		const selected : number[] = [];

		for( const direction of this.tree.tree ) {
			for( const group of direction.children ) {
				for( const subject of group.children ) {
					if( subject.checked ) {
						selected.push( direction.id );
						break;
					}
				}

				if( selected.indexOf( direction.id ) > -1 )
					break;
			}
		}

		this.selectedDirections = selected;
	}

	removeElement( array : number[], workSubjectId : number ) : void {
		const index : number = array.indexOf( workSubjectId, 0 );
		if( index > -1 ) {
			array.splice( index, 1 );
		}
	}

	toggleHasSimpleTypes() : void {
		this.hasSimpleWorkTypes = !this.hasSimpleWorkTypes;
		this.changeWorkTypes( AuctionWorkTypeGroupType.Simple, this.hasSimpleWorkTypes );
	}

	toggleHasMiddleTypes() : void {
		this.hasDiplomWorkTypes = !this.hasDiplomWorkTypes;
		this.changeWorkTypes( AuctionWorkTypeGroupType.DiplomTypes, this.hasDiplomWorkTypes );
	}

	toggleHasHardTypes() : void {
		this.hasDissWorkTypes = !this.hasDissWorkTypes;
		this.changeWorkTypes( AuctionWorkTypeGroupType.DissTypes, this.hasDissWorkTypes );
	}

	changeWorkTypes( group : AuctionWorkTypeGroupType, enable : boolean ) : void {
		const model : ChangeWorkTypeModel = new ChangeWorkTypeModel();
		model.group = group;
		model.enable = enable;
		this.apiService.changeWorkTypes( model ).subscribe();
	}

	onSubmit( $event : PreventDoubleSubmitEvent ) : void {
		this.apiService.saveSettings( this.postModel ).subscribe( x => {
			if( $event )
				$event.enableSubmit();

			if( x.errorMessage ) {
				this.showError( x.errorMessage );
			}
			else
			{
				this.eventService.trigger( 'auction-saved-succesfull' );
			}

			this.postModel.addWorkSubjects = [];
			this.postModel.deleteWorkSubjects = [];
		} );
	}

	errorMessage : string;

	showError( errorMessage : string ) : void {
		this.errorMessage = errorMessage;
		setTimeout( () => {
			this.errorMessage = null;
		}, 5000 );
	}

	ngOnDestroy() : void {
		this.eventService.unsubscribe( this.saveAuctionSubscription );
	}
}
