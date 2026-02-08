// src/index.js
import "./styles.css";

console.log('Working')

test('capitalize first letter of "canada"', () => {
  expect(capitalizeFirstLetter('canada')).toBe('Canada');
});