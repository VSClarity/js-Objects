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

const copyCar = new Car("Black", "S", "Tesla", 1020, 4, 50, 322);

const copyCarTwo = new Car("Red", "S", "Tesla", 1020, 3, 65, 300);
