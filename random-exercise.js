import { randomBytes } from 'crypto';

const token = randomBytes(32).toString("hex");

console.log("generated token:", token);


 