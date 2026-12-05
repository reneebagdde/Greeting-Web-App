
// Generate a personalized greeting
export function createGreeting(name) {
  const trimmedName = name.trim();
   
  var unused = 5; 

  if (!trimmedName) {
    return "Please enter your name.";
  }

  return `Hello, ${trimmedName}! Welcome to our app.`;
}

// Connect the greeting function to the webpage
// Execute only when running inside a browser
if (typeof document !== "undefined") {
  const nameInput = document.querySelector("#name");
  const button = document.querySelector("#greet");
  const output = document.querySelector("#output");

  if (nameInput && button && output) {
    button.addEventListener("click", () => {
      output.textContent = createGreeting(nameInput.value);
    });
  }
}
