const r = require("raylib");
const { createWorld } = require("./world/world");
const { handleInput } = require("./systems/input");
const { updateSimulation } = require("./systems/simulation");
const { drawUI } = require("./world/drawUI");
const { drawParticles } = require("./world/particles");

const running = () => !r.WindowShouldClose();

const setup = () => {
  const screen = {
    width: 1000,
    height: 600,
    fps: 60,
    title: "Time Machine",
  };

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(screen.width, screen.height, screen.title);
  r.SetTargetFPS(screen.fps);

  const world = createWorld(screen);

  return { screen, world };
};

const update = (simulation) => {
  const { screen, world } = simulation;
  const dt = r.GetFrameTime();

  handleInput(world, dt);
  updateSimulation(world, screen, dt);
};

const draw = (simulation) => {
  const { world } = simulation;

  r.BeginDrawing();
  r.ClearBackground(r.BLACK);

  drawParticles(world);
  drawUI(world);

  r.EndDrawing();
};

const teardown = () => r.CloseWindow();

module.exports = {
  running,
  setup,
  update,
  draw,
  teardown,
};
