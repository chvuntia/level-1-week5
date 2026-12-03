
# Day 23: A two-message interaction

Complete this separate page for Assignment 1. Use your own fictional activity and two useful messages.

## Steps

1. Complete the HTML title and page content in `index.html`.
2. Add a native `button` with `type="button"`, a readable action label, and a unique ID. Add a paragraph with a different unique ID and `aria-live="polite"`. Its initial HTML should contain your first message.
3. Link `script.js` as an external script with `defer` in the HTML head. Keep the `style.css` link and give the page readable spacing and a usable narrow layout.
4. In `script.js`, select your button and paragraph with `document.querySelector`. Declare a Boolean that tracks which message is selected.
5. Define a named function with one Boolean parameter. Use `if/else` to return the correct message string for each state. Returning a value and displaying a value are different jobs.
6. Attach a `click` listener with `addEventListener`. In it, switch the Boolean and assign the message function's returned value to the paragraph's `textContent`.
7. Save all files. Open this `index.html` in a browser, or `/day-23/` in the Codespaces forwarded preview. Do not try to run this DOM script with Node.
8. Predict and test initial text, one activation, and a second activation. The second activation must restore the exact initial message. Test the focused native button with Enter and Space. Inspect the browser Console for errors.
9. Complete [TESTS.md](TESTS.md) and the explanation below. Review Git changes, commit, push, and verify GitHub shows your final files.

## My explanation

- Fictional activity and why these two messages help a visitor: The two messages encourage visitors to express their personal style, stay creative, and explore new fashion trends.
- My button ID and paragraph ID: The button allows visitors to activate the message, and the paragraph displays the message on the page.
- My Boolean variable and what each value means: My Boolean variable is isInspired. The value true means the visitor has activated the button and receives an encouraging message. The value false means the button has returned to the original message.
- My function name and the parameter it receives: My function is named getFashionMessage, and it receives one Boolean parameter called isInspired. It uses an if/else statement to return a different message depending on whether the value is true or false.
- Trace one activation from event to returned message to visible result: When the visitor clicks the button, the click event activates the function. The Boolean value changes from false to true, and the function returns, "Your style is amazing! Keep being creative!" The paragraph updates to display that message on the webpage.
- What `defer` helps with in this page: The defer attribute allows the HTML page to load before the JavaScript runs. This helps ensure the button and paragraph exist before the JavaScript tries to select them.
- Any repair, retest, or unfinished part: I will test the button to make sure the first click displays the inspirational message and the second click restores the original message. I will also check that the page displays correctly on different screen sizes.

## How I opened the page

TODO: Explain the local file route or the Codespaces preview command/path you actually used, without credentials or private preview links.
 I right clicked on index.html and selected reveal file in Explorer. 