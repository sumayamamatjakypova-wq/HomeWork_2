


const getActiveEmployees = (users) => {

  if (users.length === 0) {
    return "Список пуст";
  }
  const activeUsers = users.filter(
    user => user.age >= 18 && user.isActive === true
  );


  return activeUsers.map(user => user.name);
};

const EMPLOYEES_LIST = [
  { id: 1, name: "Боб", age: 25, isActive: true },
  { id: 2, name: "Мария", age: 30, isActive: false },
  { id: 3, name: "Артур", age: 16, isActive: true },
  { id: 4, name: "Абдукарим", age: 19, isActive: true }
];

const activeNames = getActiveEmployees(EMPLOYEES_LIST);
console.log("Допущены к работе:", activeNames);

const emptyResult = getActiveEmployees([]);
console.log("Результат для пустого списка:", emptyResult);