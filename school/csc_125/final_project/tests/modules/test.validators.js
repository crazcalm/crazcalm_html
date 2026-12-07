import { assert } from "https://cdn.jsdelivr.net/npm/chai@5.1.1/+esm";
import {
  BoundValidator,
  BoundValidationError,
  PositiveValidator,
  PositiveValidationError,
  RadiansValidator,
  RadiansValidationError,
  BooleanValidator,
  BooleanValidationError,
} from "../../js/modules/validators.js";

describe("BoundValidator", function () {
  const max = 300;
  const min = 0;
  let validator;

  beforeEach(() => {
    validator = new BoundValidator(min, max);
  });

  describe("validate()", function () {
    it("should throw error for -1", function () {
      assert.throws(
        () => {
          validator.validate(-1);
        },
        BoundValidationError,
        "-1 is outside of the bounds(0, 300)",
      );
    });

    it("should throw error for 301", function () {
      assert.throws(
        () => {
          validator.validate(301);
        },
        BoundValidationError,
        "301 is outside of the bounds(0, 300)",
      );
    });

    it("should not throw error for 300", function () {
      assert.doesNotThrow(() => {
        validator.validate(300);
      }, BoundValidationError);
    });

    it("should not throw error for 0", function () {
      assert.doesNotThrow(() => {
        validator.validate(0);
      }, BoundValidationError);
    });

    it("should not throw error for 100", function () {
      assert.doesNotThrow(() => {
        validator.validate(100);
      }, BoundValidationError);
    });
  });
});

describe("PositiveValidator", () => {
  let validator;

  describe("validate", () => {
    it("Should throw an error when value is 0", () => {
      validator = new PositiveValidator();
      assert.throws(
        () => {
          validator.validate(0);
        },
        PositiveValidationError,
        "value <0> must be positive",
      );
    });

    it("Should not throw an error when value is 1", () => {
      validator = new PositiveValidator();
      assert.doesNotThrow(() => {
        validator.validate(1);
      }, PositiveValidationError);
    });
  });
});

describe("RadiansValidator", () => {
  let validator;

  describe("validate", () => {
    it("Should throw an error when value is -1", () => {
      validator = new RadiansValidator();
      assert.throws(
        () => {
          validator.validate(-1);
        },
        RadiansValidationError,
        "is outside of the radian bounds of 0 to 2*Math.PI",
      );
    });

    it("Should throw an error when value is 2.001 * Math.PI", () => {
      validator = new RadiansValidator();
      assert.throws(
        () => {
          validator.validate(2.001 * Math.PI);
        },
        RadiansValidationError,
        "is outside of the radian bounds of 0 to 2*Math.PI",
      );
    });

    it("Should not throw an error when value is 1", () => {
      validator = new RadiansValidator();
      assert.doesNotThrow(() => {
        validator.validate(Math.PI);
      }, RadiansValidationError);
    });
  });
});

describe("BooleanValidation", () => {
  let validator;
  describe("validate()", () => {
    it("Should not throw an error when value is of type boolean", () => {
      validator = new BooleanValidator();
      assert.doesNotThrow(() => {
        validator.validate(true);
        validator.validate(false);
      }, BooleanValidationError);
    });

    it("Should throw an error when value is not of type booleans", () => {
      validator = new BooleanValidator();
      assert.throws(() => {
        validator.validate(1);
      }, BooleanValidationError);
    });
  });
});
