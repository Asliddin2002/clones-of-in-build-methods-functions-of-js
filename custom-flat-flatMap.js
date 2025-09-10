const arr = [1, 2, 3, [4, 5, [6, 7]], 8, [9]];

const depth = 1;

Array.prototype.customFlat = function (depth = 1) {
  if (typeof depth !== "number") {
    throw new TypeError(depth + " is not type number");
  }
  const flatArr = [];
  for (let i = 0; i < this.length; i++) {
    if (Array.isArray(this[i]) && depth > 0) {
      flatArr.push(...this[i].customFlat(depth - 1));
    } else {
      flatArr.push(this[i]);
    }
  }

  return flatArr;
};

const newArr = arr.customFlat(depth);

console.log(newArr); 

