import { PositiveValidationError } from "./errors.js";

export { PositiveValidator };

class PositiveValidator {
    constructor() { }
    validate(value) {
        if (value <= 0) {
            throw new PositiveValidationError(`value <${value}> must be positive`);
        }
    }
}