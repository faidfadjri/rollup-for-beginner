import foo from "./foo.js";

export default function () {
  console.log(foo);
  import("./calculator.js").then(({ add }) => {
    console.log("2 + 3 =", add(2, 3));
  });
}
