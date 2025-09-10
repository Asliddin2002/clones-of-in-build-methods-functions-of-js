const array = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

Array.prototype.customMap = function (callback) {
  if (typeof callback !== "function") {
    throw new TypeError(callback + " is not a function");
  }
  const result = [];
  for (let i = 0; i < this.length; i++) {
    if (i in this) result.push(callback(this[i], i, this));
  }

  return result;
};

const newArray = array.customMap((num) => num * 10);

console.log(newArray); // Output: [10, 20, 30, 40, 50, 60, 70, 80, 90, 100]
