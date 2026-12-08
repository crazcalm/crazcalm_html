import { Arc } from "./commands/arc.js";
import { MoveTo } from "./commands/moveTo.js";
import { LineTo } from "./commands/lineTo.js";
import { BaseCommand } from "./commands/base.js";
import {
  X,
  Y,
  Radius,
  StartAngle,
  EndAngle,
  Counterclockwise,
} from "./values.js";
import {
  BoundValidator,
  RadiansValidator,
  BooleanValidator,
  PositiveValidator,
} from "./validators.js";

function commandFactoryFromJSON(payload, xBound, yBound) {
  /*
    { commandName → "arc", xPosition → "1", yPosition → "1", radius → "2", startAngle → "0.0001", endAngle → "-0.0003" }
     { commandName → "moveTo", xPosition → "1", yPosition → "2" }
    */
  let result;
  switch (payload["name"]) {
    case "arc":
      result = new Arc(
        new X(payload["x"], new BoundValidator(0, xBound)),
        new Y(payload["y"], new BoundValidator(0, yBound)),
        new Radius(payload["radius"], new PositiveValidator()),
        new StartAngle(payload["startAngle"], new RadiansValidator()),
        new EndAngle(payload["endAngle"], new RadiansValidator()),
        new Counterclockwise(payload["counterclockwise"], new BooleanValidator()),
      );
      break;
    case "moveTo":
      result = new MoveTo(
        new X(payload["x"], new BoundValidator(0, xBound)),
        new Y(payload["y"], new BoundValidator(0, yBound)),
      );
      break;
    case "lineTo":
      result = new LineTo(
        new X(payload["x"], new BoundValidator(0, xBound)),
        new Y(payload["y"], new BoundValidator(0, yBound)),
      );
      break;
    default:
      throw new Error(
        `${payload["commandName"]} is not a supported command name`,
      );
  }
  // Calls the validate method on all the inputs
  result.validate();
  return result;
}

export { Arc, MoveTo, LineTo, BaseCommand, commandFactoryFromJSON };
