# COSC 219 — Lab 10

## Fetch, JSON & jQuery

This lab retrieves trail information from JSON files using Fetch and jQuery. It handles four application states: loading, loaded, empty and error.

## Fetch and HTTP Errors

When the server returns a 404 error, fetch does not automatically reject the request. We must check response.ok and throw an error before parsing the JSON.

## jQuery

The .text() method displays content as plain text, while .html() interprets content as HTML. Using .text() prevents server data from being interpreted as unwanted HTML.

## Testing

The self-check was run using Live Server in Google Chrome.

Result: 33 passed, 0 to fix.

## AI Declaration

I used ChatGPT for code relevant examples, explanations and debugging. I reviewed and tested the implementation myself.