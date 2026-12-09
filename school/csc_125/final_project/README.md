# Final Project
This final project is a proof of concept on an idea that I really wanted to try out.

Essentially, I created a form that allows me to create canvas commands that I can use to draw on the canvas. It sounds simple, but the details of creating canvas commands during runtime that you can save in an intermediate format and use whenever you want is not as straight forward as it sounds (hahahahahaha)

## Application
Assuming you are using my python simple server setup, you can reach the application at [http://localhost:9000/](http://localhost:9000/)

### Limitations
The biggest limitation with the approach is that a typical canvas piece will have multiple drawings within it that start with `ctx.beginPath` and end command to signify that this drawing is done. This application does not allow for that. We have one begin path and one end command.

### Canvas Commands
In this proof of concept, I only implemented 3 canvas commands; [moveTo](https://developer.mozilla.org/en-US/docs/Web/API/Window/moveTo), [lineTo](https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D/lineTo) and [arc](https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D/arc).

#### Arc Command:
The startAngle and the endAngle are in Radians. To make the calculations easier, my form only allows you to put in numbers between 0 and 2. We then multiply that number with Math.PI to calculate the value.

## Setup Dependencies
- bootstrap 5
- Jquery is linked, but I am not using it...

### Server
This project uses JavaScript Modules in the html. As a result, you must run the HTML files with a server. I am using the python simple http server, but feel free to use any server you want.

#### Python simple http server
Run the following command at the root of the `final_project` directory.

```
python -m http.server 9000
```

Note: The location where you run the server matters because the root server path dictates where all the relative files will be located.


## Tests
Using [Mocha](https://mochajs.org/) for unit tests that run in the browser. To view the unit tests, go to [http://localhost:9000/test-index.html](http://localhost:9000/test-index.html).

Note: The closer I got to the deadline, the fewer tests I wrote, but the tests I did write saved me a lot of time and frustration in the long run.