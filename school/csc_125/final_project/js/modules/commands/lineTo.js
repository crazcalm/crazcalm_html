import { BaseCommand } from "./base.js";

class LineTo extends BaseCommand {
  constructor(x, y) {
    super("lineTo", ["x", "y"], [x, y]);
  }
}

export { LineTo };
