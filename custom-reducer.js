const data = [9, 8, 7, 6, 5, 4, 3, 2, 1];

Array.prototype.customReduce = function (callback, initialValue) {
  if (typeof callback !== "function") {
    throw new TypeError(callback + " is not a function");
  }
  let result = initialValue || 0;
  for (let i = 0; i < this.length; i++) {
    if (i in this) result = callback(result, this[i], i, this);
  }

  return result;
};

const sum = data.customReduce((acc, curr) => acc * curr, 1);

console.log(sum); // Output: 362880
