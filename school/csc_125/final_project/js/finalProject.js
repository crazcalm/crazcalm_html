const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");
const formCommand = document.querySelector("form");
const formCommandSelector = document.querySelector("form #selectCommand");
const formCommandTemplateArea = document.querySelector("#commandArgForForm");
const htmlCommandList = document.querySelector("#commandList");
const drawOnCanvasButton = document.querySelector("#drawOnCanvasButton");
const resetCanvasButton = document.querySelector("#resetCanvasButton");
const deleteLastCommandButton = document.querySelector("#deleteLastCommand");
const deleteAllCommandsButton = document.querySelector("#deleteAllCommands");
const saveCommandDialog = document.querySelector("#SaveCommandsDialog");
const cancelSaveDialogButton = document.querySelector("#cancelSaveDialog");
const saveDialogForm = saveCommandDialog.querySelector("form");
const loadCommandDialog = document.querySelector("#LoadCommandsDialog");
const loadCommandDialogForm = loadCommandDialog.querySelector("form");
const cancelLoadDialogButton = document.querySelector("#cancelLoadDialog");
const loadLoadDialogButton = document.querySelector("#loadLoadDialog");
const loadDialogSelect = document.querySelector("#loadCommandsSelect");
const saveCommandsButton = document.querySelector("#saveCommands");
const loadCommandsButton = document.querySelector("#loadCommands");

const commandSelectorTemplateMapping = new Map();
commandSelectorTemplateMapping.set("arc", "#ArcArgTemplate");
commandSelectorTemplateMapping.set("moveTo", "#XYArgTemplate");
commandSelectorTemplateMapping.set("lineTo", "#XYArgTemplate");

const localStorageKey = "Session";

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
  if (commandList.list < 1) {
    alert("please add commands to list");
    return;
  }
  ctx.reset();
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

loadCommandsButton.addEventListener('click', () => {
  if (!localStorage.getItem(localStorageKey)) {
    alert("There are not saved items");
    return;
  }

  let data = JSON.parse(localStorage.getItem(localStorageKey));


  //clear the options
  loadDialogSelect.innerHTML = "";

  // add the options
  Object.keys(data).forEach((name) => {
    let option = document.createElement("option");
    option.textContent = name;
    option.setAttribute("value", name);
    loadDialogSelect.appendChild(option);
  })

  loadCommandDialog.showModal();
});

saveCommandsButton.addEventListener('click', () => {
  if (commandList.length < 1) {
    alert("There are no commands to save");
    return;
  }
  saveCommandDialog.showModal();
});

saveDialogForm.addEventListener("submit", (event) => {
  event.preventDefault();

  let data = new FormData(saveDialogForm);
  let saveName = data.get("saveName").trim();

  if (saveName.length < 1) {
    alert("Please enter a name");
    return;
  }

  let saveObject;
  if (localStorage.getItem(localStorageKey)) {
    saveObject = JSON.parse(localStorage.getItem(localStorageKey));
  } else {
    saveObject = {}
  }

  saveObject[saveName] = commandList.list;
  localStorage.setItem(localStorageKey, JSON.stringify(saveObject));

  //clear input
  saveDialogForm.querySelector("input").value = "";

  saveCommandDialog.close();
});

cancelSaveDialogButton.addEventListener("click", (event) => {
  event.preventDefault()
  saveCommandDialog.close();
});

cancelLoadDialogButton.addEventListener("click", (event) => {
  event.preventDefault()
  loadCommandDialog.close();
});

loadCommandDialogForm.addEventListener("submit", (event) => {
  event.preventDefault();

  let data = new FormData(loadCommandDialogForm);
  let loadName = data.get("loadName");

  let storedData = JSON.parse(localStorage.getItem(localStorageKey))

  let newCommands = [];
  let command;
  storedData[loadName].forEach((commandPayload) => {
    try {
      command = window.MyApp.commands.commandFactoryFromJSON(
        commandPayload,
        parseInt(canvas.getAttribute("width")),
        parseInt(canvas.getAttribute("height")),
      );
    } catch (error) {
      alert(`Error when loading commands: ${error.message}`);
      return;
    }
    newCommands.push(command);
  });


  // add command to list
  commandList.reset()
  newCommands.forEach((item) => { commandList.push(item) });
  commandList.clearHTML(htmlCommandList);
  commandList.addToHTML(htmlCommandList);

  loadCommandDialog.close();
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
      li.classList.add("list-group-item");
      element.appendChild(li);
    }
  }
  clearHTML(element) {
    element.innerHTML = "";
    element.textContent = "Command List:"
  }
  draw(context) {
    for (let command of this.list) {
      command.callCommand(context);
    }
  }
}

let commandList = new CommandList();
