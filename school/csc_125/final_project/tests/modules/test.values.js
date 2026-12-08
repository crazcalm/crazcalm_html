import { assert } from 'https://cdn.jsdelivr.net/npm/chai@5.1.1/+esm';


import { BaseValue } from "../../js/modules/values/base.js";
import { PositiveValidator, ValidationError } from "../../js/modules/validators.js";


describe("BaseValue", function () {
    const name1 = "name1";
    const name2 = "name2";
    const value1 = -1;
    const value2 = 3
    const validator = new PositiveValidator();
    let value;

    beforeEach(() => {
        value = new BaseValue(name1, value1, validator);
    });

    describe("get name()", function () {
        it("should pull the name of the command", function () {
            assert.equal(value.name, name1)
        });
    });

    describe("set name()", () => {
        it("should set the name of the command", () => {
            value.name = name2;
            assert.equal(value.name, name2);
        });
    });

    describe("get value()", function () {
        it("should pull the value of the command", function () {
            assert.equal(value.value, value1);
        });
    });

    describe("set value()", () => {
        it("should set the value of the command", () => {
            value.value = value2;
            assert.equal(value.value, value2);
        });
    });

    describe("get validator()", function () {
        it("should pull the validator of the command", function () {
            assert.equal(value.validator, validator);
        });
    });

    describe("validate()", () => {
        it("should throw an error when the value fails validation", () => {
            assert.throws(() => { value.validate() }, ValidationError, "name1: Validation Error -- value <-1> must be positive")
        })

    });


});