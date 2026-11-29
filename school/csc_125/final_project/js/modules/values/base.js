export { BaseValue, X, Y, StartAngle, EndAngle, Radius, Counterclockwise };

class BaseValue {
    constructor(name, value, validator) {
        this._name = name;
        this._value = value;
        this._validator = validator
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
        this._validator.validate(this.value);
    }
}

class Counterclockwise extends BaseValue {
    constructor(value, validator) {
        super("counterclockwise", value, validator);
    }
}

class X extends BaseValue {
    constructor(value, validator) {
        super("x", value, validator)
    }
}

class Y extends BaseValue {
    constructor(value, validator) {
        super("y", value, validator)
    }
}

class StartAngle extends BaseValue {
    constructor(value, validator) {
        super("startAngle", value, validator)
    }
}

class EndAngle extends BaseValue {
    constructor(value, validator) {
        super("endAngle", value, validator)
    }
}

class Radius extends BaseValue {
    constructor(value, validator) {
        super("radius", value, validator)
    }
}