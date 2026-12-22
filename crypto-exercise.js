import { createHash } from "crypto";

// 1. Create input data
const message = "Avail Tie-dye Wears"

//2. Create a SHA-256 hash
const hash =  createHash("sha256");

//3. Pass the message into the hash
hash.update(message);

//4. generate the final hash
const result = hash.digest("hex");

//5. Display the final hash
console.log("Original message:", message);
console.log("Generated hash:", result);

