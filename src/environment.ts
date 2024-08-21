export interface IEnvironment
    extends IEnvironmentGetter,
        IEnvironmentSetter,
        IEnvironmentHas,
        IEnvironmentLoader,
        IEnvironmentUnsetter {}

export interface IEnvironmentGetter {
    /**
     * @description Get a environment value.
     * @example
     * // config.json
     * {
     *  port: 8080,
     *  logger: {
     *    level: "debug"
     *  }
     * }
     *
     * // main.ts
     * config.get("port") // 8080
     * config.get("logger") // { level: "debug" }
     * config.get("logger.level") // "debug"
     * config.get(["logger", "level"]) // debug
     */
    get(key: string | string[]): string | null;
    get<T = string | object>(key: string | string[], options?: { parse?(value: string): T }): T | null;
    get<T = string | object>(key: string | string[], options?: { defaultValue: T; parse?(value: string): T }): T;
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
