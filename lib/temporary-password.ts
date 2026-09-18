import { randomInt } from "node:crypto";

const LOWER = "abcdefghijkmnopqrstuvwxyz";
const UPPER = "ABCDEFGHJKLMNPQRSTUVWXYZ";
const DIGITS = "23456789";
const SYMBOLS = "!@#$%&*+-_?";
const ALL = `${LOWER}${UPPER}${DIGITS}${SYMBOLS}`;

function pick(characters: string) {
  return characters[randomInt(characters.length)];
}

export function generateTemporaryPassword(length = 18) {
  if (!Number.isInteger(length) || length < 10) throw new Error("Temporary passwords must be at least 10 characters.");
  const characters = [pick(LOWER), pick(UPPER), pick(DIGITS), pick(SYMBOLS)];
  while (characters.length < length) characters.push(pick(ALL));
  for (let index = characters.length - 1; index > 0; index -= 1) {
    const swapIndex = randomInt(index + 1);
    [characters[index], characters[swapIndex]] = [characters[swapIndex], characters[index]];
  }
  return characters.join("");
}
