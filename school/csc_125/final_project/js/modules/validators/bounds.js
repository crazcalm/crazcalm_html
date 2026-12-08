import { BoundValidationError } from "./errors.js";

export { BoundValidator };


class BoundValidator {
    constructor(min, max) {
        this.min = parseFloat(min);
        this.max = parseFloat(max);
    }

    validate(value) {
        if (value > this.max || value < this.min) {
            throw new BoundValidationError(`${value} is outside of the bounds(${this.min}, ${this.max})`)
        }
    }
}
