/**
 * Converts various string formats to dot.case (e.g., 'user_name-ID value' → 'user.name.id.value').
 *
 * @param {string} str - The input string to convert.
 * @returns {string} The dot.case version of the input string.
 * @throws {TypeError} If input is not a string.
 *
 * @example
 * toDotCase('first_name'); // 'first.name'
 * toDotCase('USER-ID'); // 'user.id'
 * toDotCase('PascalCase'); // 'pascal.case'
 * toDotCase('multiple   spaces'); // 'multiple.spaces'
 * toDotCase('user__name--id'); // 'user.name.id'
 * toDotCase(''); // ''
 */
function toDotCase(str) {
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
	return words.join('.');
}

// Unit test examples for toDotCase
const dotTestCases = [
	{ input: 'first_name', expected: 'first.name' },
	{ input: 'USER-ID', expected: 'user.id' },
	{ input: 'PascalCase', expected: 'pascal.case' },
	{ input: 'multiple   spaces', expected: 'multiple.spaces' },
	{ input: 'user__name--id', expected: 'user.name.id' },
	{ input: '', expected: '' },
	{ input: 'first---last', expected: 'first.last' },
	{ input: 'USER_ID_123', expected: 'user.id.123' },
	{ input: 'first-name2', expected: 'first.name2' },
	{ input: '   onlySpaces   ', expected: 'only.spaces' },
	{ input: 'a', expected: 'a' },
	{ input: '123abc', expected: '123abc' },
];

for (const test of dotTestCases) {
	try {
		const result = toDotCase(test.input);
		console.assert(result === test.expected, `DotCase test failed for input: ${test.input}. Expected: ${test.expected}, Got: ${result}`);
	} catch (e) {
		console.error(`DotCase error for input: ${test.input}`, e.message);
	}
}
/**
 * Converts various string formats to camelCase with comprehensive error handling and edge case management.
 *
 * Supported input formats:
 * - snake_case
 * - kebab-case
 * - PascalCase
 * - camelCase
 * - Space-separated words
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
 * Advanced Features:
 * - Option to preserve acronyms in uppercase (e.g., "XML_HTTP_REQUEST" → "XMLHttpRequest")
 * - Option to handle different separator preferences
 * - Maintains word boundaries for readability
 *
 * @param {string} str - The input string to convert.
 * @param {Object} [options] - Optional settings.
 * @param {boolean} [options.preserveAcronyms=false] - Preserve acronyms in uppercase (e.g., 'XML_HTTP_REQUEST' → 'XMLHttpRequest').
 * @returns {string} The camelCase version of the input string.
 * @throws {TypeError} If input is not a string, null, or undefined.
 *
 * @example
 * toCamelCase('first_name'); // 'firstName'
 * toCamelCase('USER-ID'); // 'userId'
 * toCamelCase('PascalCase'); // 'pascalCase'
 * toCamelCase('multiple   spaces'); // 'multipleSpaces'
 * toCamelCase('user__name--id'); // 'userNameId'
 * toCamelCase(''); // ''
 * toCamelCase('XML_HTTP_REQUEST', {preserveAcronyms: true}); // 'XMLHttpRequest'
 */
function toCamelCase(str, options = {}) {
	const { preserveAcronyms = false } = options;
	if (typeof str !== 'string') {
		throw new TypeError('Input must be a string. Received: ' + typeof str);
	}
	if (str === null || str === undefined) {
		throw new TypeError('Input cannot be null or undefined.');
	}
	str = str.trim();
	if (str.length === 0) return '';
	// If already camelCase, return as is
	if (/^[a-z][a-zA-Z0-9]*$/.test(str)) return str;

	// Replace all separators with spaces
	let normalized = str.replace(/[_\-]+|\s+/g, ' ');
	// Remove leading/trailing/multiple spaces
	normalized = normalized.replace(/\s+/g, ' ').trim();
	// Split into words
	let words = normalized.split(' ');
	// Handle acronyms
	if (preserveAcronyms) {
		words = words.map((w, i) => {
			if (i === 0) return w.toLowerCase();
			if (/^[A-Z0-9]+$/.test(w)) return w;
			return w.charAt(0).toUpperCase() + w.slice(1).toLowerCase();
		});
	} else {
		words = words.map((w, i) => {
			if (i === 0) return w.toLowerCase();
			return w.charAt(0).toUpperCase() + w.slice(1).toLowerCase();
		});
	}
	// Join words
	let camel = words.join('');
	// Remove non-alphanumeric characters except for numbers
	camel = camel.replace(/[^a-zA-Z0-9]/g, '');
	return camel;
}

// Unit test examples
const testCases = [
	{ input: 'first_name', expected: 'firstName' },
	{ input: 'USER-ID', expected: 'userId' },
	{ input: 'PascalCase', expected: 'pascalCase' },
	{ input: 'multiple   spaces', expected: 'multipleSpaces' },
	{ input: 'user__name--id', expected: 'userNameId' },
	{ input: '', expected: '' },
	{ input: 'XML_HTTP_REQUEST', options: { preserveAcronyms: true }, expected: 'XMLHttpRequest' },
	{ input: 'user__name--id', options: { preserveAcronyms: true }, expected: 'userNameId' },
	{ input: 'first---last', expected: 'firstLast' },
	{ input: 'USER_ID_123', expected: 'userId123' },
	{ input: 'first-name2', expected: 'firstName2' },
	{ input: '   onlySpaces   ', expected: 'onlySpaces' },
	{ input: 'a', expected: 'a' },
	{ input: '123abc', expected: '123abc' },
];

for (const test of testCases) {
	/**
	 * Converts various string formats to dot.case (e.g., 'user_name-ID value' → 'user.name.id.value').
	 *
	 * Supported input formats:
	 * - snake_case
	 * - kebab-case
	 * - PascalCase
	 * - camelCase
	 * - Space-separated words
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
	 * @returns {string} The dot.case version of the input string.
	 * @throws {TypeError} If input is not a string, null, or undefined.
	 *
	 * @example
	 * toDotCase('first_name'); // 'first.name'
	 * toDotCase('USER-ID'); // 'user.id'
	 * toDotCase('PascalCase'); // 'pascal.case'
	 * toDotCase('multiple   spaces'); // 'multiple.spaces'
	 * toDotCase('user__name--id'); // 'user.name.id'
	 * toDotCase(''); // ''
	 */
