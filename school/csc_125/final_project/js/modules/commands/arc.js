import { BaseCommand } from "./base.js";

class Arc extends BaseCommand {
    constructor(x, y, radius, startAngle, endAngle, counterclockwise) {
        super(
            "arc",
            ["x", "y", "radius", "startAngle", "endAngle", "counterclockwise"],
            [x, y, radius, startAngle, endAngle, counterclockwise],
        );
    }
}

export { Arc };