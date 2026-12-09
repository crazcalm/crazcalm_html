import { BaseCommand } from "./base.js";

class Arc extends BaseCommand {
    constructor(x, y, radius, startAngle, endAngle, counterclockwise) {
        super(
            "arc",
            ["x", "y", "radius", "startAngle", "endAngle", "counterclockwise"],
            [x, y, radius, startAngle, endAngle, counterclockwise],
        );
    }
    toJSON() {
        let result = super.toJSON();
        result["startAngle"] = result["startAngle"] / Math.PI;
        result["endAngle"] = result["endAngle"] / Math.PI;
        return result;
    }
}

export { Arc };