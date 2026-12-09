import { assert } from "https://cdn.jsdelivr.net/npm/chai@5.1.1/+esm";

import {
  BaseCommand,
  commandFactoryFromJSON,
} from "../../js/modules/commands.js";
import { PositiveValidator } from "../../js/modules/validators.js";
import {
  X,
  Y,
  StartAngle,
  EndAngle,
  Radius,
  Counterclockwise,
} from "../../js/modules/values.js";

describe("BaseCommand", function () {
  const name1 = "name1";
  const name2 = "name2";
  const config = ["x", "y"];
  const validator = new PositiveValidator();
  const x = new X(10, validator);
  const y = new Y(5, validator);
  const args1 = [x, y];
  const args2 = [y, x];
  let command;

  beforeEach(() => {
    command = new BaseCommand(name1, config, args1);
  });

  describe("get name()", function () {
    it("should pull the name of the command", function () {
      assert.equal(command.name, name1);
    });
  });

  describe("set name()", () => {
    it("should set the name of the command", () => {
      command.name = name2;
      assert.equal(command.name, name2);
    });
  });

  describe("get config()", function () {
    it("should pull the config for the command", function () {
      assert.equal(command.config, config);
    });
  });

  describe("getArgsList()", () => {
    it("should get the args in config order", () => {
      assert.deepEqual(command.getArgsList(), [x.value, y.value]);
    });

    it("should get the args in config order -- args out of order", () => {
      command = new BaseCommand(name1, config, args2);
      assert.deepEqual(command.getArgsList(), [x.value, y.value]);
    });
  });

  describe("toJSON()", () => {
    it("should create a json string of command", () => {
      let expected = JSON.stringify({ name: "name1", x: 10, y: 5 });
      assert.equal(JSON.stringify(command), expected);
    });
  });

  describe("callCommand", () => {
    it("should be able to call Math.min", () => {
      command = new BaseCommand("min", config, args2);
      let result = command.callCommand(Math);
      assert.equal(result, y.value);
    });
    it("should be able to call command that takes 0 args", () => {
      command = new BaseCommand("toString", [], []);
      let result = command.callCommand(new Number(5));
      assert.equal(result, "5");
    });
  });

  describe("toString", () => {
    it("Should create string of command with default prefix", () => {
      let result = "ctx.name1(10, 5);";
      assert.equal(command.toString(), result);
    });
  });
});

describe("commandFactoryFromJSON", () => {
  let xBound = 200;
  let yBound = 300;

  it("should return Arc for arc", () => {
    let payload = {
      name: "arc",
      x: 5,
      y: 10,
      startAngle: 0,
      endAngle: 2,
      radius: 5,
      counterclockwise: true,
    };
    let result = commandFactoryFromJSON(payload, xBound, yBound);
    assert.isObject(result);
    assert.equal(
      JSON.stringify(result),
      JSON.stringify({
        name: "arc",
        x: 5,
        y: 10,
        radius: 5,
        startAngle: 0,
        endAngle: 6.283185307179586,
        counterclockwise: true,
      }),
    );
  });

  it("should return LineTo for lineTo", () => {
    let payload = {
      name: "lineTo",
      x: 5,
      y: 10,
    };
    let result = commandFactoryFromJSON(payload, xBound, yBound);
    assert.isObject(result);
    assert.equal(
      JSON.stringify(result),
      JSON.stringify({ name: "lineTo", x: 5, y: 10 }),
    );
  });

  it("should return MoveTo for moveTo", () => {
    let payload = {
      name: "moveTo",
      x: 5,
      y: 10,
    };
    let result = commandFactoryFromJSON(payload, xBound, yBound);
    assert.isObject(result);
    assert.equal(
      JSON.stringify(result),
      JSON.stringify({ name: "moveTo", x: 5, y: 10 }),
    );
  });
});
