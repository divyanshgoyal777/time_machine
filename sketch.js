const r = require("raylib");

const running = () => !r.WindowShouldClose();

const setup = () => { };

const update = () => { };

const draw = () => { };

const teardown = () => r.CloseWindow();

module.exports = { running, setup, update, draw, teardown, };