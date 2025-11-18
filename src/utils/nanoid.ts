// Small, dependency-free id generator for React keys, file naming, etc.
// Not cryptographically secure; adequate for local project ids.
const ALPHABET =
  "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ_abcdefghijklmnopqrstuvwxyz-";

export function nanoid(size: number = 21): string {
  let id = "";
  for (let i = 0; i < size; i++) {
    const rand = Math.floor(Math.random() * ALPHABET.length);
    id += ALPHABET[rand];
  }
  return id;
}
