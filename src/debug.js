const brokenLoop = (start, end) => {
  let result 
  = '';
  for (let i = start; i <= end; i += 1) {
    result += i;
  }
  return result;
};

// Inside `brokenLoop` it looks like we're trying to use a loop to compile a bunch of numbers into a string. 
// However, the loop's condition and incrementor look wrong. Can read what the tests are expecting and fix this function?

const brokenNested = () => {
  let result = '';
  for (let i = 0; i < 2; i++) {
    for (let j = 0; j < 10; j++) {
      result += `-${i}${j}`;
    }
  }
  return result.slice(1);
};

module.exports = {
  brokenLoop,
  brokenNested,
};
