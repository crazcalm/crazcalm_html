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

function commandFactoryFromJSON(payload) {
  /*
    { commandName → "arc", xPosition → "1", yPosition → "1", radius → "2", startAngle → "0.0001", endAngle → "-0.0003" }
     { commandName → "moveTo", xPosition → "1", yPosition → "2" }
    */
  let result;
  switch (payload["commandName"]) {
    case "arc":
      // TODO: Add counterclockwise to html field list for arc
      //[x, y, radius, startAngle, endAngle, counterclockwise],
      result = new Arc(
        new X(payload["xPosition"]),
        new Y(payload["yPosition"]),
        new Radius(payload["radius"]),
        new StartAngle(payload["startAngle"]),
        new EndAngle(payload["endAngle"]),
        new Counterclockwise(payload["counterclockwise"]),
      );
      break;
    case "moveTo":
      result = new MoveTo(
        new X(payload["xPosition"]),
        new Y(payload["yPosition"]),
      );
      break;
    case "lineTo":
      result = new LineTo(
        new X(payload["xPosition"]),
        new Y(payload["yPosition"]),
      );
      break;
    default:
      throw new Error(
        `${payload["commandName"]} is not a supported command name`,
      );
  }
  return result;
}

export { Arc, MoveTo, LineTo, BaseCommand, commandFactoryFromJSON };
