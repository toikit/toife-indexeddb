export declare const useIndexedDB: (db: string, store: string) => {
    open(): Promise<IDBDatabase>;
    set(key: string, value: any): Promise<void>;
    get(key: string): Promise<any>;
};
