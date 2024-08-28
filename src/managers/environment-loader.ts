import dotenv from "dotenv";
import { existsSync } from "node:fs";
import { IEnvironmentLoader } from "../environment";

export abstract class EnvironmentLoader implements IEnvironmentLoader {
    public async load(
        uri: string,
        settings?: { checkFileExists?: boolean; override?: boolean; cwd?: string }
    ): Promise<void>;
    public async load(source: Record<string, string>, settings?: { override?: boolean; cwd?: string }): Promise<void>;
    public async load(
        sourceOrUri: Record<string, string> | string,
        settings?: { checkFileExists?: boolean; override?: boolean; cwd?: string }
    ): Promise<void>;
    public async load(
        sourceOrUri?: Record<string, string> | string,
        settings?: { checkFileExists?: boolean; override?: boolean; cwd?: string }
    ): Promise<void> {
        if (!sourceOrUri) {
            throw new TypeError("No source or uri provided");
        }

        if (typeof sourceOrUri === "string") {
            if (existsSync(sourceOrUri) === false && settings?.checkFileExists === true) {
                throw new Error(`Environment file not found: ${sourceOrUri}`);
            }

            dotenv.config({ path: sourceOrUri, override: settings?.override });
        } else {
            dotenv.populate(process.env as any, sourceOrUri, { override: settings?.override });
        }
    }
}
