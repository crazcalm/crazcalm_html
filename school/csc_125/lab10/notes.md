# Lab 10

Build a Cloud Infrastructure Operations Dashboard

## Requirements

- [X] Jquery 3.7.1
- [X] Run code in JQuery.ready function
- [X] Bootstrap 5 navbar (navbar navbar-dark bg-dark) and a main container (main.container).

### Dashboard User Interface

- [X] 2 cards
  - [X] One for system notices and animated visual triggers
  - [X] One for managing an active deployment task queue (similar to lab9 system modules card)

#### Card 1 (System Alerts & Visual FX)

- [X] id="cluster-banner" -- Navbar banner id
- [X] classes -> alert, alert-info
- [X] initial text indicating normal operations
- [X] "button group" (not sure what that means) with 3 distinct buttons
  - [X] btn-toggle-severity: Triggers a state swap
  - [X] btn-fade-banner: Triggers a fade animation.
  - [X] btn-slide-banner: Triggers a sliding animation.

#### Card 2 (Active Deployment Queue):

- [X] Card with a submission form (id="deployment-form"), text input (id="deployment-input") and an "Enqueue" submit button.
- [X] Unordered list containing (id="deployment-list", classes -> list-group)
- [X] pre-populate list with one at least one item and status badge

### Jquery Requirements

- [X] Use `.on` for event handler bindings
- [X] Use `.toggleClass` method to swap between classes `alert-info` and `alert-danger` on `#cluster-banner`
- [X] Use `.hasClass` and `.html` functions to update the banner's bold text depending n whether the cluster state is critical or normal? (Seems silly...)

### Visual Effects requirements

- [X] Bind `#btn-fade-banner` to `.fadeToggle(400)` on `#cluster-banner`
- [X] Bind `#btn-slide-banner` to `.slideToggle(400)` to `#cluster-banner`

### Form requirements

Ignore... This has implementation details in it that I do not agree with. For example, you should create a FormData object and pull the form data from that instead of calling JQuery.val on that form field. In general, I don't think we should use JQuery for things that have straight forward solution in vanilla HTML, CSS and JS.

High level:

- [X] Invalid entries should raise an alert
- [X] Valid entries get added to the end of the list queue (do it directly by appending to the html list element)

### Hidden requirements:

- [X] Severity states: Normal or Critical
