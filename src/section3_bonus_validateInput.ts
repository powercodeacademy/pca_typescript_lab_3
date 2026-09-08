// Write a function called `validateInput` that accepts one of the following:
// - a string (must be non-empty)
// - a number (must be greater than 0)
// - an object with a `valid` boolean property
//
// Return `true` if the input is valid, otherwise return `false`.
// Use type narrowing (`typeof`, `in`) to handle each case.


function validateInput(input: string | number | object
  ) :boolean {
  if (typeof input === "string") {
    return input.length > 0
  } else if (typeof input === "number") {
    return input > 0
  } else if (typeof input === "object" && input !== null) {
    return "valid" in input && typeof input.valid === "boolean" && input.valid
  }
  return false
}