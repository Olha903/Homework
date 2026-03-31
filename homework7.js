// ДЗ 10.2. Без А
/[^Aa]{6,}/g
/[^аАа-яА-ЯіІїЇєЄ]{6,}/g

// ДЗ 10.1. Параноя

const re = /^[A-Za-z0-9]+(\.[A-Za-z0-9])+@([\w-]+\.)+[\w-]{3}$/gm

var arr = [
  {
      userName:"Test",
      lastName:"Test",
      email:"test.test@gmail.com"
  },
  {
      userName:"Dmitro",
      lastName:"Porohov",
      email:"dmitro.porohov@yahoo.com>"
  },
  {
      userName:"Andrii",
      lastName:"",
      email:"andrii@mail.ru" // Нам такі не підходять
  },
];
console.log(arr.filter(el => el.email));