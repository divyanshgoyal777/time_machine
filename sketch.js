const r = require("raylib");
const { createWorld } = require("./world/world");
const { handleInput } = require("./systems/input");
const { updateSimulation } = require("./systems/simulation");
const { drawUI } = require("./world/drawUI");
const { drawParticles } = require("./world/particles");

const running = () => !r.WindowShouldClose();

const initializeScreen = () => {
  const screen = {
    width: 1000,
    height: 600,
    fps: 60,
    title: "Time Machine",
  };

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(screen.width, screen.height, screen.title);
  r.SetTargetFPS(screen.fps);

  return screen;
};

const setup = () => {
  const screen = initializeScreen();
  const world = createWorld(screen);

  return { screen, world };
};

const update = ({ screen, world }) => {
  const dt = r.GetFrameTime();

  handleInput(world, dt);
  updateSimulation(world, screen, dt);
};

const draw = ({ world }) => {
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
