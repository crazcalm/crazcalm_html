# Overview

The idea is to create a form that will allow you to add commands to a list of commands that you can use to draw on a canavs. The "storage" component will be using local stoages to keep the last set of commands.

## More details

I need a form, a convas, a command list box and a few buttons to draw on the canvas, reset the canvas and, possible, dowload the script for the image.

### The Form

The form will have a dropdown select of the different type of commands you can submit. Based on the command that is selected, we will have to updated the content of the form to fit that commands paramters.

#### Starting command list

Starting with a very short list because there are things I still do not understand yet. So you can think of this as a POC list.

- moveTo
- lineTo
- arc

### Canvas

I need to mess with it to learn the limitations of this approach

### Command list

I need to work out storing the commands. I am guessing that I will store them in json, but then I have to figure out the UI and binding everything together. Meh... Think about it later.

### Buttons

I want to have a draw button so that I have a clear marker for when I should be drawing to the canvas.

The reset button to clear the commands.
I might need an undo button to remover the last command.
This may lead to me needing a redo button to undo the undo...

And then I will have way too much functionality.

## Have second thoughts...

This is going to be slightly more complicated than I thought because need to have a "beginPath" to start my drawing and an "stroke" or "fill" call to end that drawing, but a single portrait can have many drawing in it. So now I have to store each drawing, which means that I will have to be able to begin and end multiple drawings and save state for each one.

I think I can do this.

- I will have one portrait per page.
- One portrait has many drawing.
- A drawing has an implicit beginPath call, a list of commands, and an explicit endPath call.
- I now need to have a view for the list of drawings and, when selected, you are now working on that drawing.

In theory, this will allow you to paint drawings on top of each other.
Then, for effect, maybe have a play button that makes your portrait with a 2 second delay before each photo.

Wait, this entire idea is dependent on me because able to dynamically create executable javascript... Can I do that?

The answer is yes:

```
const methodName = "someMethod";

if (typeof obj[methodName] === "function") {
    obj[methodName]();
}
```

JS also has an unpacking technique (`...args`) like python's \*:

```
const obj = {
    add(a, b, c) {
        return a + b + c;
    },

    greet(firstName, lastName) {
        console.log(`Hello, ${firstName} ${lastName}`);
    }
};

const methodName = "add";
const args = [10, 20, 30];

if (typeof obj[methodName] === "function") {
    console.log(obj[methodName](...args)); // 60
}
```

This means that I can have a Base class for commands:
class Command:

- commandName
- arguments

  def getCommandName
  def getArguments

This is going to be a long day...

## Other Notes

### Form

The inputs are pretty flexable. I will need to add more valdators to the input. For example, I need to make sure that x and y are whole numbers.

I also need to decide on the angle fields. I am thinking that the user will put in the `value` for `value * Math.PI` so that it will be easier for them to put in the value (It is hard to manually put in the value for 2PI...)

I also need to figure out a good way of displaying instructions for what the form inputs are...

## 12/06/2026 TODOs

- [x] Create validator for counterclockwise
- [x] add counterclockwse to the arc command (was already there)
- [ ] consider added "optional args" to base command class
- [x] create list commands -- visible on the screen
- [x] create a draw function to write draw on the screen (just to show that the idea works...)

## Next steps:

The proof of concept is done. Now I need to make this look like and actual project and add the local storage save functionality.

I will use my notebook for UI Desgin notes, but I can write my long list of programming TODOs here.

- [x] Add list of viable command when form selection error appears
- [ ] Add section to form that explains the commands (possibly links to the appropriate MDN page).
- [ ] Switch document.querySelector to use Jquery (Will maybe use...)
- [ ] Add demo programs that can be ran
- [x] Add a button to reset current list of commands
- [x] add a button to remove the most recent command
- [ ] Add a save button
- [x] update the form names xPosition and yPosition to be x and y because I think I can then reuse the technique for creating the commands again when I load them from local storage.
- [ ] The demo programs can be saved as JSON files and be loaded the same way as the local storage.
- [ ] A README that explains the project

If I can accomplish the above and also create a decent bootstrap frontend for it, I will be done.

I just learned of dialog boxes. I think I will implement that with the localstorage and then work on making the application pretty and do the little things like README docs + information about the commands.
