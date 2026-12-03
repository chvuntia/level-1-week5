// This is an incomplete starter. Run the finished page in a browser.
// TODO: Select the button and message paragraph by their IDs.
const fashionButton = document.getElementById("fashionButton");

const fashionMessage = document.getElementById("fashionMessage");
// TODO: Declare Boolean state matching the initial message in HTML.
function getFashionMessage(isInspired) {
    if (isInspired === true) {
        return "Your style is amazing! Keep being creative!";
    } else {
        return "Explore new trends and find your inspiration!";
    }
}// TODO: Define a named function that accepts the Boolean and returns a message.
function getFashionMessage(isInspired) {
    if (isInspired === true) {
        return "Your style is amazing! Keep being creative!";
    } else {
        return "Explore new trends and find your inspiration!";
    }
}
// TODO: Add a click listener that changes the Boolean and updates textContent.
let isInspired = false;

fashionButton.addEventListener("click", function() {
    isInspired = !isInspired;

    fashionMessage.textContent = getFashionMessage(isInspired);
});
// using the function's return value. A second activation must restore the first message.
let isInspired = false;

fashionButton.addEventListener("click", function() {
    isInspired = !isInspired;

    const message = getFashionMessage(isInspired);

    fashionMessage.textContent = message;
});
