/**
 * Converts a given string to camelCase.
 * Words are split by spaces, underscores, or hyphens.
 * Example:
 *   toCamelCase('hello world') // returns 'helloWorld'
 *   toCamelCase('make_this-camel case') // returns 'makeThisCamelCase'
 *
 * @param {string} str - The input string to convert.
 * @returns {string} The camelCase version of the input string.
 */
function toCamelCase(str) {
    return str
        .split(/[\s_-]+/)
        .map((word, idx) =>
            idx === 0
                ? word.toLowerCase()
                : word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
        )
        .join('');
}