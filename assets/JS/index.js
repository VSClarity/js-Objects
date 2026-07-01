// 3

function OutObjects(obj) {
  for (let key in obj) {
    console.log(key, obj[key]);
  }
}

OutObjects(User);
