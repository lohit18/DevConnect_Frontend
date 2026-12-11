const avatar = (name) =>
  `https://api.dicebear.com/7.x/avataaars/svg?seed=${name}`;

export const DEMO_CONNECTIONS = [
  { _id: "demo-c1", firstName: "Aarav", lastName: "Sharma", age: 26, gender: "male",
    photoURL: avatar("Aarav"), skills: ["React", "Node.js"] },
  { _id: "demo-c2", firstName: "Priya", lastName: "Nair", age: 24, gender: "female",
    photoURL: avatar("Priya"), skills: ["Python", "AWS"] },
];

export const DEMO_REQUESTS = [
  { _id: "demo-r1", fromUserId: { _id: "demo-u1", firstName: "Rohan", lastName: "Mehta", age: 28, gender: "male",
    photoURL: avatar("Rohan"), skills: ["Java", "Docker"] } },
  { _id: "demo-r2", fromUserId: { _id: "demo-u2", firstName: "Sneha", lastName: "Reddy", age: 25, gender: "female",
    photoURL: avatar("Sneha"), skills: ["Flutter", "Firebase"] } },
];