import { randomBytes } from "crypto";

const tokenA = randomBytes(16).toString("hex");
const tokenB = randomBytes(32).toString("hex");

console.log("Generated token(16bytes):", tokenA);
console.log("Generated token(32bytes):", tokenB);
