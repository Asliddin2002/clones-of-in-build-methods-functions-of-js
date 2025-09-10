const data = ["a", "b", "c", "d", "e"];

Array.prototype.customForEach = function (callback) {
  if (typeof callback !== "function") {
    throw new TypeError(callback + " is not a function");
  }
  for (let i = 0; i < this.length; i++) {
    if (i in this) callback(this[i], i, this);
  }
};

data.customForEach((item, index) => {
  console.log(`Item at index ${index} is ${item}`);
});

// Output:
// Item at index 0 is a
// Item at index 1 is b
// Item at index 2 is c
// Item at index 3 is d
// Item at index 4 is e
