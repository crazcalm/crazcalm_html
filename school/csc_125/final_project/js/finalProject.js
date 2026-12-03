const formCommandSelector = document.querySelector("form #selectCommand");
const formCommandTemplateArea = document.querySelector("#commandArgForForm");
const commandSelectorTemplateMapping = new Map();
commandSelectorTemplateMapping.set("arc", "#ArcArgTemplate");
commandSelectorTemplateMapping.set("moveTo", "#XYArgTemplate");
commandSelectorTemplateMapping.set("lineTo", "#XYArgTemplate");

function getCommandSelectorTemplateValue(name) {
  let result = commandSelectorTemplateMapping.get(name);
  if (result === undefined) {
    throw new Error(
      `${name} is not in the list of valid options (TODO: add options)`,
    );
  }
  return result;
}

function formCommandSelectorHandler(event) {
  event;
  console.log(event);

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

// EventHandlers
formCommandSelector.addEventListener("change", formCommandSelectorHandler);
