const takeSnapshot = (world) => {
  const { timeLine } = world;

  timeLine.snapshots.push({
    time: world.time,
    particles: structuredClone(world.particles),
  });

  if (timeLine.snapshots.length > 1200) timeLine.snapshots.shift();

  timeLine.currentIndex = timeLine.snapshots.length - 1;
};

const restoreSnapshot = (world, index) => {
  const { timeLine } = world;

  if (index < 0 || index >= timeLine.snapshots.length) return;

  const snapshot = timeLine.snapshots[index];

  world.time = snapshot.time;
  world.particles = structuredClone(snapshot.particles);
  timeLine.currentIndex = index;
};

module.exports = {
  takeSnapshot,
  restoreSnapshot,
};
