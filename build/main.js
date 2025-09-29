var foo = "Welcome to Rollup";

function main () {
  console.log(foo);
  import('./calculator-DLaJnjgA.js').then(({ add }) => {
    console.log("2 + 3 =", add(2, 3));
  });
}

export { main as default };
