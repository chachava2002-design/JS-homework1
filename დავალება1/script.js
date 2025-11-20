let number = 100;

if (number < 50) {
  console.log("less 50ზე");
} else if (number > 20) {
  console.log("more 20ზე");
} else {
  console.log("false");
}

let name1 = "Mariam";

name1 === "Mariam" ? console.log(true) : console.log(false);

let name2 = "Mariam";

switch (name2) {
  case "Mariam":
    console.log(true);
    break;
  default:
    console.log(false);
}
