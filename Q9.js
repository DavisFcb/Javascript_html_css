// Erros in the code snippet:
// document.querySelector() returns either an element or null, not an array.
// When querySelector finds an element, trying to access .length will return undefined.
// When querySelector returns null, trying to access .length will throw "Cannot read property 'length' of null"


// SOLUTION:
if (document.querySelector("#item_number") && window.Analytics.tracking.item.sku) {
    // do something
}

