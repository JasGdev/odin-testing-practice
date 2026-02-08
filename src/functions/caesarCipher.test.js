test("create cipher text Alphabet shift 1", () => {
  expect(createCipherText("abcdefghijklmnopqrstuvwxyz", 1)).toBe(
    "bcdefghijklmnopqrstuvwxyza",
  );
});

test("create cipher text Alphabet shift 2", () => {
  expect(createCipherText("abcdefghijklmnopqrstuvwxyz", 2)).toBe(
    "cdefghijklmnopqrstuvwxyzab",
  );
});

test("create cipher text Alphabet shift 3", () => {
  expect(createCipherText("abcdefghijklmnopqrstuvwxyz", 3)).toBe(
    "defghijklmnopqrstuvwxyzabc",
  );
});

function createCipherText(string, shiftValue) {
  return string.substring(shiftValue) + string.substring(0, shiftValue);
}

test("test shifting 1", () => {
  expect(caesarCipher("bcd", 1)).toBe("cde");
});

test("test shifting 2", () => {
  expect(caesarCipher("bcd", 2)).toBe("def");
});

test("test wrapping", () => {
  expect(caesarCipher("xyz", 3)).toBe("abc");
});

test("test upper case", () => {
  expect(caesarCipher('HeLLo', 3)).toBe('KhOOr');
});

test("test all upper case", () => {
  expect(caesarCipher('HELLO', 3)).toBe('KHOOR');
});

test("test punctuations", () => {
  expect(caesarCipher('Hello, World!', 3)).toBe('Khoor, Zruog!');
});


function caesarCipher(string, shiftValue) {
  const plainTextAlphabet = "abcdefghijklmnopqrstuvwxyz";
  const cipherTextAlphabet = createCipherText(plainTextAlphabet, shiftValue);

  const stringArray = Array.from(string);

  let output = [];

  stringArray.forEach((value) => {
    if (plainTextAlphabet.includes(value.toLowerCase())){
        const valueIndex = plainTextAlphabet.indexOf(value.toLowerCase());
        let cipherValue = cipherTextAlphabet.charAt(valueIndex);
        if (value == value.toUpperCase()){
            cipherValue = cipherValue.toUpperCase();
        }
        output.push(cipherValue);
    } else {
        output.push(value);
    }
  });

  return output.join('');
}
