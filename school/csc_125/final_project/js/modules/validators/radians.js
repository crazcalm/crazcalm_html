import { RadiansValidationError } from "./errors.js";

export { RadiansValidator };

class RadiansValidator {
    constructor() {
        this.min = 0;
        this.max = 2 * Math.PI;
    }

    validate(value) {
        if (value > this.max || value < this.min) {
            throw new RadiansValidationError(`${value} is outside of the radian bounds of 0 to 2*Math.PI`)
        }
    }
}