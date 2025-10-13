// function toCamelCase(str) {
//     return str
//         .replace(/[_\-\s]+(.)?/g, (_, chr) => chr ? chr.toUpperCase() : '')
//         .replace(/^[A-Z]+/, match => match.toLowerCase())
//         .replace(/^[a-z]/, match => match.toLowerCase());
// }

// // Example usage:
// console.log(toCamelCase('first name'));      // firstName
// console.log(toCamelCase('user_id'));         // userId
// console.log(toCamelCase('SCREEN_NAME'));     // screenName
// console.log(toCamelCase('mobile-number'));   // mobileNumber

/**
 * Adds two numbers and returns their sum
 * @param {number} a - First number
 * @param {number} b - Second number
 * @returns {number} The sum of a and b
 * @throws {Error} If inputs are not valid numbers
 */
function addNumbers(a, b) {
    // Check for null or undefined values
    if (a === null || a === undefined) {
        throw new Error('First parameter cannot be null or undefined');
    }
    
    if (b === null || b === undefined) {
        throw new Error('Second parameter cannot be null or undefined');
    }
    
    // Check if both parameters are numbers
    if (typeof a !== 'number' || typeof b !== 'number') {
        throw new Error('Both parameters must be numbers. Received: ' + 
            typeof a + ' and ' + typeof b);
    }
    
    // Check for NaN values
    if (isNaN(a) || isNaN(b)) {
        throw new Error('Parameters cannot be NaN');
    }
    
    // Check for infinite values
    if (!isFinite(a) || !isFinite(b)) {
        throw new Error('Parameters must be finite numbers');
    }
    
    return a + b;
}

// Example usage:
try {
    console.log(addNumbers(5, 3));      // 8
    console.log(addNumbers(-2, 7));     // 5
    console.log(addNumbers(0, 0));      // 0
    console.log(addNumbers(3.14, 2.86)); // 6
} catch (error) {
    console.error('Error:', error.message);
}

// These will throw errors:
try {
    console.log(addNumbers('5', 3));    // Error: Both parameters must be numbers
} catch (error) {
    console.error('Error:', error.message);
}

try {
    console.log(addNumbers(5, null));   // Error: Second parameter cannot be null or undefined
} catch (error) {
    console.error('Error:', error.message);
}

try {
    console.log(addNumbers(5, undefined)); // Error: Second parameter cannot be null or undefined
} catch (error) {
    console.error('Error:', error.message);
}

try {
    console.log(addNumbers(NaN, 3));    // Error: Parameters cannot be NaN
} catch (error) {
    console.error('Error:', error.message);
}