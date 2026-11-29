# Final Project

## Setup Dependencies
This project uses JavaScript Modules in the html. As a result, you must run the HTML files with a server. I am using the python simple http server, but feel free to use any server you want.

### Python simple http server
Run the following command at the root of the `final_project` directory.

```
python -m http.server 9000
```

Note: The location where you run the server matters because the root server path dictates where all the relative files will be located.


## Tests
Using [Mocha](https://mochajs.org/) for unit tests that run in the browser. To view the unit tests, go to [http://localhost:9000/test-index.html](http://localhost:9000/test-index.html).