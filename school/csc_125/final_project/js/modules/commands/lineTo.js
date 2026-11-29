import { BaseCommand } from "./base.js";

class LineTo extends BaseCommand {
    constructor(x, y) {
        super(
            "LineTo",
            ["x", "y"],
            [x, y],
        );
    }
}

export { LineTo };