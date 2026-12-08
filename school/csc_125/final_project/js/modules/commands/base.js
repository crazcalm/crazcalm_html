export { BaseCommand };

class BaseCommand {
  constructor(name, config, args) {
    this._name = name;
    this._config = config;
    this.args = args;
  }

  get name() {
    return this._name;
  }
  set name(value) {
    this._name = value;
  }

  get config() {
    return this._config;
  }

  callCommand(ctx) {
    return ctx[this.name](...this.getArgsList());
  }

  #argsInOrder() {
    let result = [];
    for (let id of this.config) {
      for (let arg of this.args) {
        if (id === arg.name) {
          result.push(arg);
        }
      }
    }
    return result;
  }

  getArgsList() {
    return this.#argsInOrder().map((item) => {
      return item.value;
    });
  }

  toJSON() {
    let result = { name: this.name };
    this.#argsInOrder().forEach((arg) => {
      result[arg.name] = arg.value;
    })

    return JSON.stringify(result);
  }

  toString(prefix_) {
    let prefix = prefix_;
    if (typeof prefix === "undefined") {
      prefix = "ctx.";
    }
    return `${prefix}${this.name}(${this.getArgsList().join(", ")});`;
  }

  validate() {
    this.args.forEach((arg) => {
      arg.validate();
    });
  }
}
