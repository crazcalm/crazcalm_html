# Lab 10

Build a Cloud Infrastructure Operations Dashboard

## Requirements

- [ ] Jquery 3.7.1
- [ ] Run code in JQuery.ready function
- [ ] Bootstrap 5 navbar (navbar
      navbar-dark bg-dark) and a main container (main.container).

### Dashboard User Interface

- [ ] 2 cards
  - [ ] One for system notices and animated visual triggers
  - [ ] One for managing an active deployment task queue (similar to lab9 system modules card)

#### Card 1 (System Alerts & Visual FX)

- [ ] id="cluster-banner"
- [ ] classes -> alert, alert-info
- [ ] initial text indicating normal operations
- [ ] "button group" (not sure what that means) with 3 distinct buttons
  - [ ] btn-toggle-severity: Triggers a state swap
  - [ ] btn-fade-banner: Triggers a fade animation.
  - [ ] btn-slide-banner: Triggers a sliding animation.

#### Card 2 (Active Deployment Queue):

- [ ] Card with a submission form (id="dpeloyment-form"), text input (id="deployment-input") and an "Enqueue" submit button.
- [ ] Unordered list containing (id="deployment-list", classes -> list-group)
- [ ] pre-populate list with one at least one item and status badge

### Jquery Requirements

- [ ] Use `.on` for event handler bindings
- [ ] Use `.toggleClass` method to swap between classes `alert-info` and `alert-danger` on `#cluster-banner`
- [ ] Use `.hasClass` and `.html` functions to update the banner's bold text depending n whether the cluster state is critical or normal? (Seems silly...)

### Visual Effects requirements

- [ ] Bind `#btn-fade-banner` to `.fadeToggle(400)` on `#cluster-banner`
- [ ] Bind `#btn-slide-banner` to `.slideToggle(400)` to `#cluster-banner`

### Form requirements

Ignore... This has implementation details in it that I do not agree with. For example, you should create a FormData object and pull the form data from that instead of calling JQuery.val on that form field. In general, I don't think we should use JQuery for things that have straight forward solution in vanilla HTML, CSS and JS.

High level:

- [ ] Invalid entries should raise an alert
- [ ] Valid entries get added to the end of the list queue (do it directly by appending to the html list element)

### Hidden requirements:

- Severity states: Normal or Critical
