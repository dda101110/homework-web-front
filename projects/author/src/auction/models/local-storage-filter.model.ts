import { AuctionFilterModel } from '../../api-service/api-service';
import { SubjectFilteringTypeEnum } from './subject-filtering-type.enum';

export class LocalStorageFilterModel {
	filter : AuctionFilterModel;
	subjectFilteringType : SubjectFilteringTypeEnum;
}