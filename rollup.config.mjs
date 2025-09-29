export default {
  input: "src/main.js",
  output: {
    dir: "build",
    format: "esm",
    manualChunks(id) {
      if (id.includes("calculator.js")) {
        return "calculator";
      }
    },
  },
};
