/* SystemJS module definition */
declare var module: NodeModule;

interface NodeModule {
	id: string;
}

interface Element {
	msMatchesSelector( selectors: string ): boolean;
}

interface Navigator {
	msSaveOrOpenBlob: ( blob: Blob, filename: string ) => void
}
