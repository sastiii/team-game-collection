(() => {
  'use strict';

  const canvas = document.getElementById('cave-canvas');
  const context = canvas.getContext('2d', { alpha: false });
  const homeScreen = document.getElementById('home-screen');
  const arrivalScreen = document.getElementById('arrival-screen');
  const startButton = document.getElementById('start-button');
  const returnButton = document.getElementById('return-button');
  const statusLabel = document.getElementById('status-label');
  const announcement = document.getElementById('screen-announcement');
  const scene = { width: 1440, height: 900, scale: 1, left: 0, top: 0 };
  const palette = {
    blue: { main: '#6edaff', light: '#d3f8ff', dark: '#176d9c', shadow: '#31c8ff' },
    purple: { main: '#c18bff', light: '#f0d8ff', dark: '#6945ad', shadow: '#a66aff' },
    green: { main: '#84efc1', light: '#dcffeb', dark: '#328d70', shadow: '#5cffc0' },
    orange: { main: '#ffb36b', light: '#ffe2b8', dark: '#a65b3e', shadow: '#ff9954' },
  };
  let particles = [];
  let rocks = [];
  let lastFrame = 0;
  let elapsed = 0;
  let running = true;
  let pixelRatio = 1;
  let frameId = 0;

  function seededRandom(seed) {
    let value = seed >>> 0;
    return () => {
      value = (value * 1664525 + 1013904223) >>> 0;
      return value / 4294967296;
    };
  }

  function createSceneDetails() {
    const random = seededRandom(1123);
    rocks = Array.from({ length: 76 }, () => ({
      x: random() * scene.width,
      y: scene.height * (0.73 + random() * 0.2),
      size: 2 + random() * 9,
      shade: Math.floor(random() * 3),
      angle: random() * Math.PI,
    }));
    particles = Array.from({ length: 52 }, () => ({
      x: random() * scene.width,
      y: random() * scene.height,
      radius: 0.7 + random() * 1.8,
      speed: 5 + random() * 15,
      drift: (random() - 0.5) * 10,
      phase: random() * Math.PI * 2,
      color: random() > 0.5 ? '#a9f9e4' : '#cbb4ff',
    }));
  }

  function resizeCanvas() {
    pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    const bounds = canvas.getBoundingClientRect();
    canvas.width = Math.round(bounds.width * pixelRatio);
    canvas.height = Math.round(bounds.height * pixelRatio);
    scene.scale = Math.max(bounds.width / scene.width, bounds.height / scene.height);
    scene.left = (bounds.width - scene.width * scene.scale) / 2;
    scene.top = (bounds.height - scene.height * scene.scale) / 2;
  }

  function polygon(points, fill, stroke, lineWidth) {
    context.beginPath();
    context.moveTo(points[0][0], points[0][1]);
    for (let index = 1; index < points.length; index += 1) {
      context.lineTo(points[index][0], points[index][1]);
    }
    context.closePath();
    context.fillStyle = fill;
    context.fill();
    if (stroke) {
      context.strokeStyle = stroke;
      context.lineWidth = lineWidth || 1;
      context.stroke();
    }
  }

  function drawBackground(time) {
    const sky = context.createLinearGradient(0, 0, 0, scene.height);
    sky.addColorStop(0, '#111523');
    sky.addColorStop(0.42, '#17182a');
    sky.addColorStop(0.78, '#111820');
    sky.addColorStop(1, '#080d12');
    context.fillStyle = sky;
    context.fillRect(0, 0, scene.width, scene.height);

    const distantGlow = context.createRadialGradient(1010, 440, 10, 1010, 440, 510);
    distantGlow.addColorStop(0, 'rgba(86, 93, 159, 0.28)');
    distantGlow.addColorStop(0.48, 'rgba(56, 71, 126, 0.11)');
    distantGlow.addColorStop(1, 'rgba(16, 20, 35, 0)');
    context.fillStyle = distantGlow;
    context.fillRect(400, 0, 1040, 850);

    for (let index = 0; index < 7; index += 1) {
      const x = 660 + index * 116;
      const top = 80 + Math.sin(index * 2.3) * 45;
      polygon(
        [[x - 9, 0], [x + 5, 0], [x + 21, top], [x + 7, top + 44], [x - 4, top + 28]],
        index % 2 ? '#202033' : '#1c2030',
      );
    }

    polygon(
      [[0, 0], [1440, 0], [1440, 105], [1380, 127], [1320, 109], [1270, 150],
        [1200, 132], [1156, 170], [1095, 134], [1046, 164], [978, 128], [920, 171],
        [857, 139], [793, 176], [733, 145], [674, 181], [610, 146], [560, 185],
        [488, 148], [430, 180], [364, 143], [300, 170], [238, 125], [170, 155],
        [108, 117], [52, 141], [0, 119]],
      '#171a27',
    );

    polygon(
      [[0, 90], [150, 128], [238, 206], [198, 286], [260, 360], [220, 441], [284, 522],
        [230, 614], [271, 710], [218, 796], [154, 900], [0, 900]],
      '#161b25',
    );
    polygon(
      [[1440, 92], [1324, 137], [1266, 223], [1301, 307], [1248, 380], [1290, 468],
        [1228, 552], [1273, 644], [1226, 735], [1300, 824], [1357, 900], [1440, 900]],
      '#151a25',
    );
    polygon(
      [[0, 755], [100, 730], [192, 755], [281, 718], [370, 753], [473, 724],
        [570, 760], [690, 729], [790, 762], [891, 727], [1008, 757], [1104, 724],
        [1205, 761], [1326, 722], [1440, 758], [1440, 900], [0, 900]],
      '#111820',
    );

    drawWallDetails();
    drawStalactites();
    drawFloor(time);
    drawCrystalClusters(time);
    drawAtmosphere(time);
  }

  function drawWallDetails() {
    const leftFacets = [
      [[0, 161], [150, 217], [201, 286], [115, 264], [0, 310]],
      [[17, 352], [221, 404], [264, 483], [164, 461], [0, 516]],
      [[0, 606], [235, 570], [265, 654], [183, 703], [0, 748]],
      [[1440, 177], [1320, 218], [1273, 289], [1360, 270], [1440, 325]],
      [[1440, 394], [1274, 429], [1237, 505], [1347, 482], [1440, 541]],
      [[1440, 635], [1261, 596], [1230, 679], [1345, 727], [1440, 765]],
    ];
    leftFacets.forEach((facet, index) => {
      polygon(facet, index % 2 ? 'rgba(53, 58, 77, 0.24)' : 'rgba(76, 70, 91, 0.16)');
      context.beginPath();
      context.moveTo(facet[0][0], facet[0][1]);
      context.lineTo(facet[2][0], facet[2][1]);
      context.strokeStyle = 'rgba(170, 175, 197, 0.09)';
      context.lineWidth = 1;
      context.stroke();
    });

    rocks.forEach((rock) => {
      context.save();
      context.translate(rock.x, rock.y);
      context.rotate(rock.angle);
      const shades = ['#252a35', '#1b222c', '#30313d'];
      polygon(
        [[-rock.size, 0], [-rock.size * 0.42, -rock.size * 0.74], [rock.size * 0.68, -rock.size * 0.55], [rock.size, rock.size * 0.14], [0, rock.size * 0.75]],
        shades[rock.shade],
      );
      context.restore();
    });
  }

  function drawStalactites() {
    const formations = [
      { x: 265, y: 112, width: 75, height: 116 },
      { x: 461, y: 137, width: 49, height: 84 },
      { x: 1008, y: 124, width: 55, height: 94 },
      { x: 1193, y: 125, width: 87, height: 139 },
    ];
    formations.forEach((form, index) => {
      const points = [
        [form.x - form.width * 0.5, form.y],
        [form.x - form.width * 0.3, form.y + form.height * 0.48],
        [form.x - form.width * 0.06, form.y + form.height * 0.76],
        [form.x + form.width * 0.07, form.y + form.height],
        [form.x + form.width * 0.22, form.y + form.height * 0.56],
        [form.x + form.width * 0.5, form.y],
      ];
      polygon(points, index % 2 ? '#252532' : '#222431', 'rgba(164, 169, 191, 0.12)');
      context.beginPath();
      context.moveTo(form.x - form.width * 0.3, form.y + 5);
      context.lineTo(form.x - form.width * 0.06, form.y + form.height * 0.76);
      context.strokeStyle = 'rgba(198, 197, 214, 0.11)';
      context.lineWidth = 1.2;
      context.stroke();
    });
  }

  function drawCrystal(x, base, size, colors, tilt, time, phase) {
    const tipX = x + tilt * size;
    const tipY = base - size;
    const shoulderY = base - size * 0.62;
    const lowerY = base - size * 0.24;
    const left = x - size * 0.32;
    const right = x + size * 0.34;
    const glow = 0.18 + (Math.sin(time * 1.4 + phase) + 1) * 0.08;

    context.save();
    context.globalAlpha = 0.78 + glow * 0.65;
    context.shadowColor = colors.shadow;
    context.shadowBlur = size * 0.42;
    context.beginPath();
    context.ellipse(x, base - size * 0.13, size * 0.7, size * 0.23, 0, 0, Math.PI * 2);
    context.fillStyle = colors.shadow;
    context.fill();
    context.restore();

    polygon(
      [[x, tipY], [right, shoulderY], [x + size * 0.3, base], [x - size * 0.26, base], [left, shoulderY]],
      colors.dark,
      'rgba(228, 247, 255, 0.44)',
      1.1,
    );
    polygon(
      [[x, tipY], [x + size * 0.04, shoulderY], [x - size * 0.02, base - size * 0.05], [left, shoulderY]],
      colors.main,
    );
    polygon(
      [[x, tipY], [right, shoulderY], [x + size * 0.04, shoulderY]],
      colors.light,
    );
    polygon(
      [[x + size * 0.04, shoulderY], [right, shoulderY], [x + size * 0.3, base], [x + size * 0.04, base - size * 0.05]],
      colors.dark,
    );

    context.beginPath();
    context.moveTo(tipX + size * 0.035, tipY + size * 0.16);
    context.lineTo(x + size * 0.18, shoulderY - size * 0.02);
    context.strokeStyle = `rgba(255, 255, 255, ${0.2 + glow * 0.5})`;
    context.lineWidth = Math.max(0.8, size * 0.012);
    context.stroke();
  }

  function drawCrystalClusters(time) {
    const clusters = [
      { x: 144, y: 785, scale: 1.24, colors: palette.blue, seed: 1 },
      { x: 344, y: 782, scale: 0.63, colors: palette.purple, seed: 2 },
      { x: 1264, y: 789, scale: 1.18, colors: palette.purple, seed: 3 },
      { x: 1072, y: 783, scale: 0.72, colors: palette.green, seed: 4 },
      { x: 868, y: 804, scale: 0.46, colors: palette.orange, seed: 5 },
      { x: 583, y: 791, scale: 0.39, colors: palette.blue, seed: 6 },
    ];
    clusters.forEach((cluster) => {
      const s = cluster.scale;
      const positions = [
        [-34, 46, 74, -0.14],
        [0, 0, 128, -0.02],
        [37, 38, 91, 0.15],
        [-68, 61, 43, -0.28],
        [72, 64, 51, 0.21],
      ];
      positions.forEach(([offset, depth, height, tilt], index) => {
        drawCrystal(
          cluster.x + offset * s,
          cluster.y + depth * s,
          height * s,
          cluster.colors,
          tilt,
          time,
          cluster.seed + index,
        );
      });
    });
  }

  function drawFloor(time) {
    const floorGlow = context.createLinearGradient(0, 740, 0, 890);
    floorGlow.addColorStop(0, 'rgba(72, 86, 114, 0)');
    floorGlow.addColorStop(0.58, 'rgba(28, 37, 48, 0.56)');
    floorGlow.addColorStop(1, 'rgba(7, 11, 15, 0.94)');
    context.fillStyle = floorGlow;
    context.fillRect(0, 730, scene.width, 170);

    context.beginPath();
    context.moveTo(0, 779);
    context.bezierCurveTo(270, 730, 390, 824, 630, 783);
    context.bezierCurveTo(906, 742, 1085, 825, 1440, 767);
    context.strokeStyle = 'rgba(147, 155, 176, 0.2)';
    context.lineWidth = 2;
    context.stroke();

    context.beginPath();
    context.moveTo(0, 809);
    context.bezierCurveTo(350, 765, 470, 859, 764, 816);
    context.bezierCurveTo(1070, 779, 1190, 846, 1440, 804);
    context.strokeStyle = 'rgba(137, 147, 164, 0.1)';
    context.lineWidth = 1;
    context.stroke();

    context.globalAlpha = 0.42;
    rocks.slice(0, 22).forEach((rock) => {
      const y = Math.max(760, rock.y);
      context.beginPath();
      context.ellipse(rock.x, y, rock.size * 1.5, rock.size * 0.55, 0, 0, Math.PI * 2);
      context.fillStyle = rock.shade ? '#333744' : '#252c36';
      context.fill();
    });
    context.globalAlpha = 1;

    const centerGlow = context.createRadialGradient(1010, 742, 6, 1010, 742, 190);
    centerGlow.addColorStop(0, `rgba(131, 175, 208, ${0.1 + (Math.sin(time) + 1) * 0.025})`);
    centerGlow.addColorStop(1, 'rgba(131, 175, 208, 0)');
    context.fillStyle = centerGlow;
    context.fillRect(790, 600, 440, 290);
  }

  function drawAtmosphere(time) {
    particles.forEach((particle) => {
      const driftX = Math.sin(time * 0.45 + particle.phase) * particle.drift;
      const rise = (time * particle.speed + particle.phase * 21) % (scene.height + 80);
      const y = scene.height + 30 - rise;
      const x = (particle.x + driftX + scene.width) % scene.width;
      const opacity = 0.25 + (Math.sin(time * 1.25 + particle.phase) + 1) * 0.24;
      context.beginPath();
      context.arc(x, y, particle.radius, 0, Math.PI * 2);
      context.fillStyle = particle.color;
      context.globalAlpha = opacity;
      context.shadowColor = particle.color;
      context.shadowBlur = particle.radius * 5;
      context.fill();
      context.shadowBlur = 0;
    });
    context.globalAlpha = 1;
  }

  function render(timestamp) {
    frameId = 0;
    if (!running) return;
    const delta = lastFrame ? Math.min((timestamp - lastFrame) / 1000, 0.05) : 0;
    lastFrame = timestamp;
    elapsed += delta;
    context.setTransform(
      scene.scale * pixelRatio,
      0,
      0,
      scene.scale * pixelRatio,
      scene.left * pixelRatio,
      scene.top * pixelRatio,
    );
    drawBackground(elapsed);
    frameId = requestAnimationFrame(render);
  }

  function setScreen(showArrival) {
    homeScreen.hidden = showArrival;
    arrivalScreen.hidden = !showArrival;
    statusLabel.textContent = showArrival ? 'CHAMBER 01 · DISCOVERED' : 'EXPEDITION READY';
    announcement.textContent = showArrival
      ? 'The first crystal cavern is ready to explore.'
      : 'Welcome to G1123: Geode Pantograph, Level 1: Crystal Beginning.';
    (showArrival ? returnButton : startButton).focus();
  }

  startButton.addEventListener('click', () => setScreen(true));
  returnButton.addEventListener('click', () => setScreen(false));
  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !arrivalScreen.hidden) setScreen(false);
  });
  window.addEventListener('resize', resizeCanvas, { passive: true });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      running = false;
      window.cancelAnimationFrame(frameId);
      frameId = 0;
      lastFrame = 0;
    } else if (!running) {
      running = true;
      frameId = requestAnimationFrame(render);
    }
  });

  createSceneDetails();
  resizeCanvas();
  frameId = requestAnimationFrame(render);
})();
