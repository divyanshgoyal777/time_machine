const sketch = require("./sketch");

const loop = (simulation) => {
  while (sketch.running()) {
    sketch.update(simulation);
    sketch.draw(simulation);
  }
};

const main = () => {
  const simulation = sketch.setup();
  loop(simulation);
  sketch.teardown();
};

main();
