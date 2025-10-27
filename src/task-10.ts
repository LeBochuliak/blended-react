
const users = ["alice", "bob", "charlie"];

interface User {
    id: number;
    name: string;
}

const toUserObjects = (arr: string[]): User[] => {
    const users = [];
    for (let i = 1; i <= arr.length; i++) {
        users.push({id: i, name: arr[i - 1]});
    };
    return users;
    
};

console.log(toUserObjects(users));
