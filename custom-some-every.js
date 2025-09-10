const data = [10, 20, 30, 40, 50];

data[100000000] = 11; // Creating hole in array

// Some
Array.prototype.customSome = function (callback) {
  if (typeof callback !== "function") {
    throw new TypeError(callback + " is not a function");
  }
  for (let i = 0; i < this.length; i++) {
    if (i in this) {
      if (callback(this[i], i, this)) {
        return true;
      }
    }
  }
  return false;
};

// Every
Array.prototype.customEvery = function (callback) {
  if (typeof callback !== "function") {
    throw new TypeError(callback + " is not a function");
  }
  for (let i = 0; i < this.length; i++) {
    if (i in this) {
      if (!callback(this[i], i, this)) {
        return false;
      }
    }
  }

  return true;
};

const timeStart = performance.now();

const isSomeBiggerThan = data.customSome((item) => item > 50);
const isEveryBiggerThan = data.customEvery((item) => item > 1);

const timeEnd = performance.now();

console.log(isEveryBiggerThan);
console.log(isSomeBiggerThan);

console.log(`customSome time: ${(timeEnd - timeStart) / 1000} seconds`);
