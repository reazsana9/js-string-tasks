// If a given string has either x, replace x by y. if the given string has X, replace it by Y.

// Hint: You should be able to check whether x or X exists. After that, search online how to replace a character in a string.

let name = "X-rays and xylophones.";
if (
    name.includes('x') ||
    name.includes('X') ||
    name.includes('y') ||
    name.includes('Y')
) {

    let updatedString = name.replaceAll('x', 'y').replaceAll('X', 'Y');

    console.log(updatedString);
} else {
    console.log("Neither 'x' nor 'X' was found.");
}
