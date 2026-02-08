test("reverse string", () => {
  expect(reverseString("canada")).toBe("adanac");
});

test("reverse string", () => {
  expect(reverseString("coke")).toBe("ekoc");
});

test("reverse string with capital", () => {
  expect(reverseString("Coke")).toBe("ekoC");
});

test("reverse string with space", () => {
  expect(reverseString("C oke")).toBe("eko C");
});

test("reverse string with symbols", () => {
  expect(reverseString("C$oke")).toBe("eko$C");
});


function reverseString(string) {
  const stringArr = string.split('')
  const reverseStringArr = stringArr.reverse()
  const reversedString = reverseStringArr.join('')
  return reversedString
}
