/**
 * Converts various string formats to kebab-case (e.g., 'user_name-ID value' → 'user-name-id-value').
 *
 * Supported input formats:
 * - Space-separated words
 * - snake_case
 * - kebab-case
 * - PascalCase
 * - camelCase
 * - Mixed formats (e.g., "user_name-ID value")
 *
 * Error Handling:
 * - Throws TypeError for non-string, null, or undefined inputs
 * - Returns empty string for empty input
 *
 * Edge Cases Handled:
 * - Leading/trailing whitespace and separators
 * - Multiple consecutive separators (e.g., "user__name", "first---last")
 * - Mixed case with numbers (e.g., "USER_ID_123", "first-name2")
 * - Special characters and unicode
 * - Very long strings
 * - Strings with only separators or whitespace
 * - Single character strings
 * - Strings starting with numbers or special characters
 *
 * @param {string} str - The input string to convert.
 * @returns {string} The kebab-case version of the input string.
 * @throws {TypeError} If input is not a string, null, or undefined.
 *
 * @example
 * toKebabCase('first_name'); // 'first-name'
 * toKebabCase('USER-ID'); // 'user-id'
 * toKebabCase('PascalCase'); // 'pascal-case'
 * toKebabCase('multiple   spaces'); // 'multiple-spaces'
 * toKebabCase('user__name--id'); // 'user-name-id'
 * toKebabCase(''); // ''
 */
function toKebabCase(str) {
	if (typeof str !== 'string') {
		throw new TypeError('Input must be a string. Received: ' + typeof str);
	}
	if (str === null || str === undefined) {
		throw new TypeError('Input cannot be null or undefined.');
	}
	str = str.trim();
	if (str.length === 0) return '';
	// Replace all separators with spaces
	let normalized = str.replace(/[_\-]+|\s+/g, ' ');
	// Remove leading/trailing/multiple spaces
	normalized = normalized.replace(/\s+/g, ' ').trim();
	// Split into words
	let words = normalized.split(' ');
	// Split PascalCase and camelCase words
	words = words.flatMap(w => w.replace(/([a-z0-9])([A-Z])/g, '$1 $2').split(' '));
	// Remove empty strings
	words = words.filter(Boolean);
	// Lowercase all words
	words = words.map(w => w.toLowerCase());
	// Remove non-alphanumeric characters except for numbers
	words = words.map(w => w.replace(/[^a-z0-9]/gi, ''));
	// Remove empty strings again
	words = words.filter(Boolean);
	return words.join('-');
}

// Unit test examples for toKebabCase
const kebabTestCases = [
	{ input: 'first_name', expected: 'first-name' },
	{ input: 'USER-ID', expected: 'user-id' },
	{ input: 'PascalCase', expected: 'pascal-case' },
	{ input: 'multiple   spaces', expected: 'multiple-spaces' },
	{ input: 'user__name--id', expected: 'user-name-id' },
	{ input: '', expected: '' },
	{ input: 'first---last', expected: 'first-last' },
	{ input: 'USER_ID_123', expected: 'user-id-123' },
	{ input: 'first-name2', expected: 'first-name2' },
	{ input: '   onlySpaces   ', expected: 'only-spaces' },
	{ input: 'a', expected: 'a' },
	{ input: '123abc', expected: '123abc' },
];

for (const test of kebabTestCases) {
	try {
		const result = toKebabCase(test.input);
		console.assert(result === test.expected, `KebabCase test failed for input: ${test.input}. Expected: ${test.expected}, Got: ${result}`);
	} catch (e) {
		console.error(`KebabCase error for input: ${test.input}`, e.message);
	}
}
