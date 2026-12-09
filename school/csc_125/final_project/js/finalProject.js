const formCommand = document.querySelector("form");
const formCommandSelector = document.querySelector("form #selectCommand");
const formCommandTemplateArea = document.querySelector("#commandArgForForm");
const htmlCommandList = document.querySelector("#commandList");
const drawOnCanvasButton = document.querySelector("#drawOnCanvasButton");
const resetCanvasButton = document.querySelector("#resetCanvasButton");
const deleteLastCommandButton = document.querySelector("#deleteLastCommand");
const deleteAllCommandsButton = document.querySelector("#deleteAllCommands");
const loadExampleButton = document.querySelector("#loadExample");

const commandSelectorTemplateMapping = new Map();
commandSelectorTemplateMapping.set("arc", "#ArcArgTemplate");
commandSelectorTemplateMapping.set("moveTo", "#XYArgTemplate");
commandSelectorTemplateMapping.set("lineTo", "#XYArgTemplate");

function getCommandSelectorTemplateValue(name) {
  let result = commandSelectorTemplateMapping.get(name);
  if (result === undefined) {
    let options = Array.from(commandSelectorTemplateMapping.keys()).join(", ");
    throw new Error(`${name} is not in the list of valid options: ${options}`);
  }
  return result;
}

function formCommandSelectorHandler(event) {
  if (formCommandTemplateArea.children.length > 0) {
    formCommandTemplateArea.children[0].remove();
  }

  let commandSelectorValue = event.target.value;
  if (commandSelectorValue == "noCommandSelected") {
    // Early return because the default option was selected
    return;
  }
  let templateID;
  try {
    templateID = getCommandSelectorTemplateValue(event.target.value);
  } catch (error) {
    alert(error.message);
    return;
  }
  let templateHTML = document.querySelector(templateID);

  let formHTML = document.importNode(templateHTML.content, true);
  let fieldsetHTML = formHTML.querySelector("fieldset");

  formCommandTemplateArea.appendChild(fieldsetHTML);
}

function formCommandButtonSubmitHandler(event) {
  event.preventDefault();

  let data = new FormData(formCommand);
  console.log(data);

  let command;
  try {
    // created Command object
    command = window.MyApp.commands.commandFactoryFromJSON(
      Object.fromEntries(data),
      parseInt(canvas.getAttribute("width")),
      parseInt(canvas.getAttribute("height")),
    );
  } catch (error) {
    alert(error.message);
    return;
  }

  // add command to list
  commandList.push(command);
  commandList.clearHTML(htmlCommandList);
  commandList.addToHTML(htmlCommandList);

  // Clear form
  formCommand.querySelectorAll("input").forEach((element) => {
    element.value = "";
  });
}

// EventHandlers
formCommandSelector.addEventListener("change", formCommandSelectorHandler);
formCommand.addEventListener("submit", formCommandButtonSubmitHandler);
resetCanvasButton.addEventListener("click", () => {
  ctx.reset();
});
drawOnCanvasButton.addEventListener("click", () => {
  ctx.beginPath();
  commandList.draw(ctx);
  ctx.stroke();
});
deleteLastCommandButton.addEventListener("click", () => {
  if (commandList.length === 0) {
    alert("No commands to delete");
    return;
  }
  commandList.pop();
  commandList.renderHTML(htmlCommandList);
});
deleteAllCommandsButton.addEventListener("click", () => {
  if (commandList.length === 0) {
    alert("No commands to delete");
    return;
  }
  commandList.reset();
  commandList.renderHTML(htmlCommandList);
});

// Setup Function
function setup() {
  // Set the form select option to the first option
  formCommandSelector.children[0].selected = true;
}
setup();

// Testing out ideas area:
class CommandList {
  constructor() {
    this.list = [];
  }
  push(item) {
    this.list.push(item);
  }
  pop() {
    return this.list.pop();
  }
  reset() {
    this.list = [];
  }
  get length() {
    return this.list.length;
  }

  renderHTML(element) {
    this.clearHTML(element);
    this.addToHTML(element);
  }

  addToHTML(element) {
    for (let command of this.list) {
      let li = document.createElement("li");
      li.textContent = command.toString("ctx.");
      element.appendChild(li);
    }
  }
  clearHTML(element) {
    if (element.children.length > 0) {
      for (let child of element.children) {
        child.remove();
      }
    }
  }
  draw(context) {
    for (let command of this.list) {
      command.callCommand(context);
    }
  }
}

let commandList = new CommandList();
