import { ValidationError } from "../validators.js";

class BaseValue {
  constructor(name, value, validator) {
    this._name = name;
    this._value = value;
    this._validator = validator;
  }
  get name() {
    return this._name;
  }
  set name(value) {
    this._name = value;
  }
  get value() {
    return this._value;
  }
  set value(newValue) {
    this._value = newValue;
  }
  get validator() {
    return this._validator;
  }
  validate() {
    try {
      this._validator.validate(this.value);
    } catch (error) {
      throw new ValidationError(
        `${this.name}: Validation Error -- ${error.message}`,
      );
    }
  }
}

class Counterclockwise extends BaseValue {
  constructor(value, validator) {
    if (typeof value === "undefined") {
      value = false;
    }

    if (typeof value !== "boolean") {
      if (value === "true") {
        value = true;
      }
      if (value === "false") {
        value = false;
      }
    }
    super("counterclockwise", value, validator);
  }
}

class X extends BaseValue {
  constructor(value, validator) {
    super("x", parseInt(value), validator);
  }
}

class Y extends BaseValue {
  constructor(value, validator) {
    super("y", parseInt(value), validator);
  }
}

class StartAngle extends BaseValue {
  constructor(value, validator) {
    super("startAngle", parseFloat(value) * Math.PI, validator);
  }
}

class EndAngle extends BaseValue {
  constructor(value, validator) {
    super("endAngle", parseFloat(value) * Math.PI, validator);
  }
}

class Radius extends BaseValue {
  constructor(value, validator) {
    super("radius", parseInt(value), validator);
  }
}

export { BaseValue, X, Y, StartAngle, EndAngle, Radius, Counterclockwise };
