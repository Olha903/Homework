var services = {
  "стрижка": "60 грн",
  "гоління": "80 грн",
  "Миття голови": "100 грн"
};

services['Розбити скло'] = "200 грн";

function price() {
  let sum = 0;

  for (let key in services) {
    let value = Number.parseFloat(services[key]);
    sum = sum + value;
  }
  return sum;
};

