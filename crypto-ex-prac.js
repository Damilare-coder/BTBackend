import { createHash,randomBytes } from "crypto";
import {  } from "crypto";

const number = "09080607985";

const hash = createHash("sha256");

hash.update(number);

const result = hash.digest("hex");

console.log("Plain number:", number);
console.log("Generated hash:", result);

//generate 16 random bytes

const token = randomBytes(16).toString("hex");

console.log("Generated token:", token);

