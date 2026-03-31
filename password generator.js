function passwordGenerator(length, lowercase, uppercase, numbers, symbols) {
  const lower = "abcdefghijklmnopqurstwxyz";
  const upper = "ABCDEFGHIHKLMNOPQURSTUVWXYZ";
  const digits = "0123456789";
  const symbol = "!@#$%^&*()_+-={}[]<>,.?/|";

  let addchars = "";
  let password = "";

  addchars += lowercase ? lower : "";
  addchars += uppercase ? upper : "";
  addchars += numbers ? digits : "";
  addchars += symbols ? symbol : "";

  if (length <= 0) {
    return "password must be atleast one";
  }

  if (addchars.length === 0) {
    return "select atleast one set of characters";
  }
  for (let x = 0; x < length; x++) {
    const randomchar = Math.floor(Math.random() * addchars.length); //selects random number from addchars and select the character from addchars at random number(randomchar) index
    password += addchars[randomchar];
  }
  return password;
}

const passwordlength = 10;
const lowercasechar = true;
const uppercasechar = true;
const digitchar = true;
const symbolchar = true;

const password = passwordGenerator(
  passwordlength,
  lowercasechar,
  uppercasechar,
  digitchar,
  symbolchar
);

console.log(`password generated:${password}`);
