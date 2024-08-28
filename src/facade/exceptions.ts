import { SystemException } from "@mosconautas/error";

export class EnvironmentException extends SystemException {}

export class MissingEnvironmentException extends EnvironmentException {
    constructor(
        public readonly key: string,
        message?: string,
    ) {
        super("missing-environment", message ?? `Environment value is required but not found "${key}"`);
    }
}
