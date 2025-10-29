// starting code
const friend = "BRUTUS";
const shiftValue = 3;
const alphabet = "abcdefghijklmnopqrstuvwxyz";

// Step 1 - Function to encrypt a single letter
function encryptLetter(letter, shift) {
  // Convert letter to lowercase to match alphabet string
  letter = letter.toLowerCase();

  // Find the letter's position in the alphabet
  let index = alphabet.indexOf(letter);

  // If it's not found (like a space or punctuation), just return it
  if (index === -1) return letter;

  // Add the shift value and wrap around alphabet using modulus (%)
  let newIndex = (index + shift) % alphabet.length;

  // Return the encrypted letter
  return alphabet[newIndex];
}

// Step 2 - Function to encrypt a whole message
function encryptMessage(word, shift) {
  // Start with an empty string to build the encrypted message
  let encrypted = "";

  // Go through each letter in the word
  for (let i = 0; i < word.length; i++) {
    // Encrypt each letter using the encryptLetter function
    encrypted += encryptLetter(word[i], shift);
  }

  // Return the final encrypted word
  return encrypted;
}

// Step 3 - Function to decrypt a single letter

function decryptLetter(letter, shift) {
  // Convert letter to lowercase to match alphabet string
  letter = letter.toLowerCase();

  // Find the letter's index in the alphabet
  let index = alphabet.indexOf(letter);

  // If it's not found, return it unchanged
  if (index === -1) return letter;

  // Subtract the shift value and wrap around correctly
  let newIndex = (index - shift + alphabet.length) % alphabet.length;

  // Return the decrypted letter
  return alphabet[newIndex];
}


// Step - Function to decrypt a whole message
function decryptMessage(word, shift) {
  // Start with an empty string to build the decrypted message
  let decrypted = "";

  // Go through each letter in the word
  for (let i = 0; i < word.length; i++) {
    // Decrypt each letter using the decryptLetter function
    decrypted += decryptLetter(word[i], shift);
  }

  // Return the final decrypted word
  return decrypted;
}
 //## Question 
// If Caesar encrypts the word "BRUTUS" using our `encryptMessage` function and then decrypts the result using our `decryptMessage` function, will he get "BRUTUS" back? Why or why not?
// A: Yes he will - encrypting moves letters forward - decrypting moves them back - while using the same shift both ways
// So the original word is restored

// Testing the functions
const encryptedFriend = encryptMessage(friend, shiftValue);
console.log("Encrypted:", encryptedFriend.toUpperCase());

const decryptedFriend = decryptMessage(encryptedFriend, shiftValue);
console.log("Decrypted:", decryptedFriend.toUpperCase());
