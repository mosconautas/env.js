export interface IEnvironment
    extends
        IEnvironmentGetter,
        EnvironmentGetterWithDefault,
        IEnvironmentRequirer,
        IEnvironmentSetter,
        IEnvironmentHas,
        IEnvironmentLoader,
        IEnvironmentUnsetter {}

export interface IEnvironmentGetter {
    get<T = string>(key: string, options?: { parse?(value: string): T }): T | null;
}

export type EnvironmentGetterWithDefault = {
    getOrDefault<T = string>(key: string, options: { defaultValue: T; parse?(value: string): T }): T;
};

export interface IEnvironmentRequirer {
    require<T = string>(key: string, options?: { parse?(value: string): T }): T;
}

export interface IEnvironmentSetter {
    /**
     * @description Set a environment value.
     */
    set<T>(key: string | string[], value: T): Promise<T>;
}

export interface IEnvironmentUnsetter {
    /**
     * @description Unset a environment value.
     */
    unset(key: string | string[]): Promise<boolean>;
}

export interface IEnvironmentHas {
    /**
     * @description Check if a environment value exists.
     */
    has(key: string | string[]): boolean;
}

export interface IEnvironmentLoader {
    load(uri: string, settings?: { override?: boolean; cwd?: string }): Promise<void>;
    load(source: Record<string, string>, settings?: { override?: boolean; cwd?: string }): Promise<void>;
}
