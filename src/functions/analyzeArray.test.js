test("analyze array test 1", () => {
    const valueToBe = {
   average: 4,
   min: 1,
   max: 8,
   length: 6
};
  expect(analyzeArray([1,8,3,4,2,6])).toEqual(
    valueToBe
  );
});

test("analyze array test 2", () => {
    const valueToBe = {
   average: 3,
   min: 1,
   max: 6,
   length: 3
};
  expect(analyzeArray([1, 2, 6])).toEqual(
    valueToBe
  );
});

test("analyze array with different numbers", () => {
  expect(analyzeArray([5, 10, 15])).toEqual({
    average: 10,
    min: 5,
    max: 15,
    length: 3
  });
});

test("analyze array with single element", () => {
  expect(analyzeArray([7])).toEqual({
    average: 7,
    min: 7,
    max: 7,
    length: 1
  });
});

test("analyze array with negative numbers", () => {
  expect(analyzeArray([-5, -2, -9])).toEqual({
    average: -16 / 3,
    min: -9,
    max: -2,
    length: 3
  });
});

test("analyze array with mixed positive and negative", () => {
  expect(analyzeArray([-3, 0, 3])).toEqual({
    average: 0,
    min: -3,
    max: 3,
    length: 3
  });
});

test("analyze array with zeros", () => {
  expect(analyzeArray([0, 0, 0])).toEqual({
    average: 0,
    min: 0,
    max: 0,
    length: 3
  });
});

function analyzeArray(array){
    const sortedArray = array.sort((a,b) => a-b);

    const analysis = {
        average: findAverage(sortedArray),
   min: sortedArray[0],
   max: sortedArray.at(-1),
   length: array.length
    }
    return analysis
}

function findAverage(array){
    let count = 0;
    let total = 0;
    array.forEach((number) => {
        count += 1;
        total += number
    })
    return total/count
}

