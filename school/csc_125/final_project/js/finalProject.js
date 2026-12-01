const formCommandSelector = document.querySelector("form #selectCommand");

function formCommandSelectorHandler(event) {
  event;
  console.log(event);
}

// EventHandlers
formCommandSelector.addEventListener("change", formCommandSelectorHandler);
