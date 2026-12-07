export {
  ValidationError,
  BoundValidationError,
  PositiveValidationError,
  RadiansValidationError,
  BooleanValidationError,
};

class ValidationError extends Error {}

class BoundValidationError extends ValidationError {
  constructor(...args) {
    super(...args);
    this.name = "BoundValidationError";
  }
}

class PositiveValidationError extends ValidationError {
  constructor(...args) {
    super(...args);
    this.name = "PositiveValidationError";
  }
}

class RadiansValidationError extends ValidationError {
  constructor(...args) {
    super(...args);
    this.name = "RadiansValidationError";
  }
}

class BooleanValidationError extends ValidationError {
  constructor(...args) {
    super(...args);
    this.name = "BooleanValidationError";
  }
}
