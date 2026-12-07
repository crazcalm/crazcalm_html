import { BooleanValidationError } from "./errors.js";

export { BooleanValidator };

class BooleanValidator {
  constructor() {}
  validate(value) {
    if (typeof value !== "boolean") {
      throw new BooleanValidationError(
        `value <${value}> must be of type boolean`,
      );
    }
  }
}
