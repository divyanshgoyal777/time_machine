const r = require("raylib");

const drawUI = (world) => {
  const { time, timeSpeed, isPause, timeLine } = world;

  r.DrawText(`Time: ${time.toFixed(2)}s`, 10, 10, 20, r.WHITE);
  r.DrawText(`Speed: ${timeSpeed.toFixed(1)}x`, 10, 35, 20, r.WHITE);
  r.DrawText(isPause ? "PAUSED" : "RUNNING", 10, 60, 20, r.GREEN);
  r.DrawText(`Snapshots: ${timeLine.snapshots.length}`, 10, 85, 20, r.WHITE);
  r.DrawText(
    "SPACE: Pause | LEFT: Rewind | RIGHT: Forward",
    10,
    115,
    18,
    r.GRAY,
  );
};

module.exports = { drawUI };
