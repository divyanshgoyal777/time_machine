const { updateParticles } = require("../world/particles");
const { takeSnapshot } = require("./timeline");

const updateSimulation = (world, screen, dt) => {
  if (world.isPause) return;

  const { timeLine } = world;

  timeLine.accumulator += dt * world.timeSpeed;

  while (timeLine.accumulator >= timeLine.interval) {
    const delta = timeLine.interval;

    world.time += delta;

    updateParticles(world, screen, delta);

    timeLine.accumulator -= delta;

    takeSnapshot(world);
  }
};

module.exports = { updateSimulation };
