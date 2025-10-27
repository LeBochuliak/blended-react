
type User = {
    username: string;
    age: number;
    city?: string;
};

type Role = 'admin' | 'user' | 'guest';

const createUserCard = (user: User, role: Role): string=> {
    return (user.city)?`${user.username} (${user.age}) — ${role} from ${user.city}`:`${user.username} (${user.age}) — ${role} from Unknown`;
};

console.log(createUserCard({ username: "Anna", age: 25, city: "Kyiv" }, "admin"));
console.log(createUserCard({ username: "Max", age: 30 }, "guest"));

