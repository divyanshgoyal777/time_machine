const { createParticles } = require("./particles");
const { takeSnapshot } = require("../systems/timeline");

const createWorld = (screen) => {
  const world = {
    particles: createParticles(20, screen),
    time: 0,
    isPause: false,
    timeSpeed: 1,

    timeLine: {
      snapshots: [],
      currentIndex: -1,
      accumulator: 0,
      interval: 0.05,
    },
  };

  takeSnapshot(world);

  return world;
};

module.exports = { createWorld };
