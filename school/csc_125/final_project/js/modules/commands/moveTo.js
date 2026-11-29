import { BaseCommand } from "./base.js";

class MoveTo extends BaseCommand {
    constructor(x, y) {
        super(
            "moveTo",
            ["x", "y"],
            [x, y],
        );
    }
}

export { MoveTo };