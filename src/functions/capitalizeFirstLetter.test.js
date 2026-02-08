
// Red—write a little test that doesn’t work, perhaps doesn’t even compile at first

// Green—make the test work quickly, committing whatever sins necessary in the process

// Refactor—eliminate all the duplication created in just getting the test to work


test('capitalize first letter of "canada"', () => {
  expect(capitalizeFirstLetter('canada')).toBe('Canada');
});

test('capitalize first letter of "canada"', () => {
  expect(capitalizeFirstLetter('mexico')).toBe('Mexico');
});

test('if first character is already capitalized', () => {
  expect(capitalizeFirstLetter('Mexico')).toBe('Mexico');
});

function capitalizeFirstLetter(word){
    return word.charAt(0).toUpperCase() + word.slice(1)
} 
  