const r = require("raylib");
const { restoreSnapshot } = require("./timeline");

function handlePlayback(world, timeline) {
  if (r.IsKeyDown(r.KEY_LEFT)) {
    world.isPause = true;
    restoreSnapshot(world, timeline.currentIndex - 1);
  }

  if (r.IsKeyDown(r.KEY_RIGHT)) {
    world.isPause = true;
    restoreSnapshot(world, timeline.currentIndex + 1);
  }
}

function handleSpeed(world, dt) {
  if (r.IsKeyDown(r.KEY_UP))
    world.timeSpeed = Math.min(5, world.timeSpeed + dt);

  if (r.IsKeyDown(r.KEY_DOWN))
    world.timeSpeed = Math.max(0.1, world.timeSpeed - dt);
}

function discardFutureHistory(world, timeline) {
  if (!world.isPause && timeline.currentIndex < timeline.snapshots.length - 1)
    timeline.snapshots = timeline.snapshots.slice(0, timeline.currentIndex + 1);
}

function handlePause(world, timeline) {
  if (r.IsKeyPressed(r.KEY_SPACE)) {
    world.isPause = !world.isPause;
    discardFutureHistory(world, timeline);
  }
}

const handleInput = (world, dt) => {
  const timeline = world.timeLine;

  handlePause(world, timeline);
  handleSpeed(world, dt);
  handlePlayback(world, timeline);
};

module.exports = { handleInput };
