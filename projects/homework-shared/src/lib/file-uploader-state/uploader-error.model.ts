import { FileModel } from '../api-service/shared-api-service';

export class UploaderError {
	constructor( message : string, file : FileModel ) {
		this.file = file;
		this.message = message;
	}

	file : FileModel;
	message : string;
}