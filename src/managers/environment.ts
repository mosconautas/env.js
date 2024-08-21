import get from "lodash/get";
import has from "lodash/has";
import set from "lodash/set";
import unset from "lodash/unset";
import type { IEnvironment } from "../environment";
import { EnvironmentLoader } from "./environment-loader";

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

    public get(key: string | string[]): string | null;
    public get<T = string | object>(key: string | string[], options?: { parse?(value: string): T }): T | null;
    public get<T = string | object>(key: string | string[], options?: { defaultValue: T; parse?(value: string): T }): T;
    public get<T = string | object>(): T | string | null {
        const key = arguments[0] as string;
        const options = arguments[1] as {
            parse?(value: string): T;
            defaultValue?: T;
        };

        const value = get<any, any>(process.env, key) ?? null;

        if (value === null) {
            return options?.defaultValue ?? null;
        }

        return options?.parse ? options.parse(value) : value;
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
