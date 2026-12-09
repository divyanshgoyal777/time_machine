const r = require("raylib");

const getRandomColor = () => {
  const colors = [r.RED, r.BLUE, r.WHITE, r.PINK, r.ORANGE];

  return colors[r.GetRandomValue(0, colors.length - 1)];
};

const createParticle = (screen) => ({
  x: r.GetRandomValue(0, screen.width),
  y: r.GetRandomValue(0, screen.height),
  radius: r.GetRandomValue(5, 20),
  velocityX: r.GetRandomValue(-3, 3),
  velocityY: r.GetRandomValue(-3, 3),
  color: getRandomColor(),
});

const createParticles = (n, screen) => {
  const particles = {};

  for (let i = 0; i < n; i++) {
    particles[i] = createParticle(screen);
  }

  return particles;
};

const getParticles = (world) => Object.values(world.particles);

const drawParticles = (world) => {
  for (const particle of getParticles(world)) {
    r.DrawCircle(particle.x, particle.y, particle.radius, particle.color);
  }
};

const changeVelocityRandomly = (particle) => {
  if (r.GetRandomValue(1, 100) <= 3) {
    particle.velocityX += r.GetRandomValue(-1, 1) * 0.2;
    particle.velocityY += r.GetRandomValue(-1, 1) * 0.2;

    particle.velocityX = Math.max(-3, Math.min(3, particle.velocityX));
    particle.velocityY = Math.max(-3, Math.min(3, particle.velocityY));
  }
};

const handleHorizontalCollision = (particle, width) => {
  if (particle.x - particle.radius < 0) {
    particle.x = particle.radius;
    particle.velocityX = Math.abs(particle.velocityX);
  }

  if (particle.x + particle.radius > width) {
    particle.x = width - particle.radius;
    particle.velocityX = -Math.abs(particle.velocityX);
  }
};

const handleVerticalCollision = (particle, height) => {
  if (particle.y - particle.radius < 0) {
    particle.y = particle.radius;
    particle.velocityY = Math.abs(particle.velocityY);
  }

  if (particle.y + particle.radius > height) {
    particle.y = height - particle.radius;
    particle.velocityY = -Math.abs(particle.velocityY);
  }
};

const updateParticles = (world, screen, delta) => {
  for (const particle of getParticles(world)) {
    particle.x += particle.velocityX * 60 * delta;
    particle.y += particle.velocityY * 60 * delta;

    changeVelocityRandomly(particle);

    handleHorizontalCollision(particle, screen.width);
    handleVerticalCollision(particle, screen.height);
  }
};

module.exports = {
  createParticles,
  updateParticles,
  drawParticles,
};
