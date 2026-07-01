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
    this.speed = this.speed + value;
    if (this.speed > this.maxSpeed) {
      this.speed = this.maxSpeed;
    }
  },
  deaccelerate(value) {
    this.speed = this.speed - value;
    if (this.speed < 0) {
      this.speed = 0;
    }
  },
  stop() {
    this.speed = 0;
  },
};
