function validateUserInput(input) {
  try {
    if (input === undefined || input === null) {
      throw new Error("Input cannot be null or undefined.");
    }
    if (typeof input !== "string") {
      throw new TypeError("Input must be a string.");
    }
    if (input.trim() === "") {
      throw new RangeError("Input cannot be empty.");
    }

    console.log("Valid input:", input);
    return true;
  } catch (error) {
    console.error("Error:", error.message);
    return false;
  }
}

function demonstrateErrorTypes() {
  try {
    
    console.log(notDeclaredVariable);

    let num = 5;
    num.toUpperCase();

    throw new Error("This is a custom error!");
  } catch (error) {
    if (error instanceof ReferenceError) {
      console.error("ReferenceError caught:", error.message);
    } else if (error instanceof TypeError) {
      console.error("TypeError caught:", error.message);
    } else {
      console.error("General Error caught:", error.message);
    }
  } finally {
    console.log("Finished handling errors.\n");
  }
}

const StringHelpers = {
  capitalize: (str) => str.charAt(0).toUpperCase() + str.slice(1).toLowerCase(),
  reverse: (str) => str.split("").reverse().join(""),
};

const ArrayHelpers = {
  sum: (arr) => arr.reduce((total, n) => total + n, 0),
  max: (arr) => Math.max(...arr),
};

console.log("=== USER INPUT VALIDATION ===");
validateUserInput("Hello");
validateUserInput("");
validateUserInput(42);

console.log("\n=== ERROR HANDLING ===");
demonstrateErrorTypes();

console.log("=== STRING HELPERS ===");
console.log("Capitalize:", StringHelpers.capitalize("javascript"));
console.log("Reverse:", StringHelpers.reverse("error"));

console.log("\n=== ARRAY HELPERS ===");
console.log("Sum:", ArrayHelpers.sum([1, 2, 3, 4]));
console.log("Max:", ArrayHelpers.max([5, 9, 2, 8]));