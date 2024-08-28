import get from "lodash/get";
import has from "lodash/has";
import set from "lodash/set";
import unset from "lodash/unset";
import { EnvironmentLoader } from "./environment.loader";
import { MissingEnvironmentException } from "./facade";
import { IEnvironment } from "./ports";

export class Environment extends EnvironmentLoader implements IEnvironment {
    protected static _instance: Environment;
    public static get instance(): Environment {
        if (!Environment._instance) {
            Environment._instance = new Environment();
        }

        return Environment._instance;
    }

    constructor();
    constructor(uri: string);
    constructor(source: Record<string, string>);
    constructor(sourceOrUri?: Record<string, string> | string) {
        super();

        if (sourceOrUri) {
            this.load(sourceOrUri);
        }
    }

    public get<T = string>(key: string, options?: { parse?(value: string): T }): T | null {
        const value = get<any, any>(process.env, key) ?? null;

        if (value === null) {
            return null;
        }

        return options?.parse ? options.parse(value) : value;
    }

    public getOrDefault<T = string>(key: string, options: { defaultValue: T; parse?(value: string): T }): T {
        const value = this.get<T>(key, options);

        if (value === null || value === undefined) {
            return options.defaultValue;
        }

        return value;
    }

    public require<T = string>(key: string, options?: { parse?(value: string): T }): T {
        const value = this.get<T>(key, options);

        if (value === null || value === undefined) {
            throw new MissingEnvironmentException(key.toString());
        }

        return value;
    }
    public async set<T>(key: string | string[], value: T): Promise<T> {
        return set<T>(process.env, key, value);
    }

    public async unset(key: string | string[]): Promise<boolean> {
        return unset(process.env, key);
    }

    public has(key: string | string[]): boolean {
        return has(process.env, key);
    }
}
