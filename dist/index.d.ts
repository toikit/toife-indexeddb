export declare const useIndexedDB: (dbName: string, storeName: string) => {
    set(key: string, value: any): Promise<void>;
    get<T = any>(key: string): Promise<T | undefined>;
    remove(key: string): Promise<void>;
    getAll<T = any>(): Promise<T[]>;
};
