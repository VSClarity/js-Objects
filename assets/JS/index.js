// 1

const User = {
  name: "Aleksey",
  family: "Chernov",
  email: "aleksche@gmail.com",
  password: "qwerty123",
  numberPhone: "+380661121122",
  address: {
    city: "Kiyv",
    street: "Pushkina",
    house: 10,
    apartment: "163",
  },
};

// 2

function greeting(user) {
  return `Доброго дня, ${user.name} ${user.family}`;
}

console.log(greeting(User));

// 3

function OutObjects(obj) {
  for (let key in obj) {
    console.log(key, obj[key]);
  }
}

OutObjects(User);

// 4

const car = {
  color: "Gray",
  model: "X",
  brand: "Tesla",
  engine_size: 670,
  capacity: 5,
  speed: 0,
  maxSpeed: 250,
  accelerate(value) {
    if (value > 0) {
      this.speed += value;

      if (this.speed > this.maxSpeed) {
        this.speed = this.maxSpeed;
      }
    } else {
      console.log("Неправильное значение");
    }
  },

  deaccelerate(value) {
    if (value > 0) {
      this.speed -= value;

      if (this.speed < 0) {
        this.speed = 0;
      }
    } else {
      console.log("Неправильное значение");
    }
  },
};

car.accelerate(223);
console.log(car.speed);
car.deaccelerate(33);
console.log(car.speed);
// 5

function Car(color, model, brand, engine_size, capacity, maxSpeed) {
  this.color = color;
  this.model = model;
  this.brand = brand;
  this.engine_size = engine_size;
  this.capacity = capacity;
  this.speed = 0;
  this.maxSpeed = maxSpeed;
}

const copyCar = new Car("Black", "S", "Tesla", 1020, 4, 322);

const copyCarTwo = new Car("Red", "S", "Tesla", 1020, 3, 300);
