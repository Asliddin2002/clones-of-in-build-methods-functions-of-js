const arr = [`apple`, `banana`, `cherry`, `date`, `elderberry`];

Array.prototype.customFilter = function (callback) {
  if (typeof callback !== "function") {
    throw new TypeError(callback + " is not a function");
  }
  const filtered = [];
  for (let i = 0; i < this.length; i++) {
    if (i in this) {
      if (callback(this[i], i, this)) {
        filtered.push(this[i]);
      }
    }
  }

  return filtered;
};

const result = arr.customFilter((fruit) => fruit.length > 5);

console.log(result); // Output: ['date']
