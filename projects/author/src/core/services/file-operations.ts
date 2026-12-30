import { FileResponse } from '../../api-service/api-service';
import { HttpStatusCode } from '@angular/common/http';
import * as FileSaver from 'file-saver';

export class FileOperations
{
	public static download = ( fileResponse : FileResponse ) : void => {
		if( fileResponse.status != HttpStatusCode.Ok )
			throw new Error( 'file download error' );

		let name : string;
		try{
			name = decodeURIComponent( fileResponse.fileName );
		}
		catch( e ) {
			name = unescape( fileResponse.fileName );
		}

		if( window.Blob )
			return FileSaver.saveAs( fileResponse.data, name );
		
		const link : HTMLAnchorElement = document.createElement( 'a' );
		link.href = URL.createObjectURL( fileResponse.data );
		link.download = name; 
		document.body.appendChild( link );
		link.click();
		document.body.removeChild( link );
		URL.revokeObjectURL( link.href );
	};
}