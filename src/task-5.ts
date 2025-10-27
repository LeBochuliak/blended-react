
interface User {
  name: string,
  age: number
}

interface UserRole extends User {
  isAdmin: boolean
}

function createUser({name, age} : User) :UserRole {
 return {
     name,
     age,
     isAdmin: false
 };
}

createUser({ name: "Alice", age: 30 });
