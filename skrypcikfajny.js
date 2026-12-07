let n = parseInt(prompt("podaj liczbe całkowita dodatnia:"));
let bin = "";

while (n > 0) {
    let a = n % 2;
    n = Math.floor(n / 2);
    bin += a;
}

console.log(bin);
