const person = {
  name: "zamin ali",
  lastName: "abro",
  age: 17,
  eduction: 10,
  married: "no",
  sblings: ["father", "mother", "brother", "sister"],
  greeting: function () {
    console.log("hello iam zamin ali");
  },
};

const car = {
  maker: "Zamin",
  model: "Mahran",
  year: 2010,
  color: ["black", "red", "green"],
  drive: function () {
    console.log("car chal rahe ha ");
  },
  stop: function () {
    console.log("car chal rukh gai ha  ");
  },
};
console.log(car.color[2]);
console.log(car.maker);
