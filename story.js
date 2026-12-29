// The walk every art direction is shown on: out of the inn, over the bridge,
// a tiger in the bamboo, night, and a dragon over the temple. The game's own
// rules play it; only the way, the hour and the weather are given.

const LONG = 17;      // seconds
const STEP = 0.2;     // seconds a step takes
const DRAGON = 11.4;  // when it comes

// `night` is 0 at noon, 0.5 at dusk, 1 at midnight; `dragon` the seconds
// since it came.
function filmed(now) {
  return {
    night: 0.5 * smoothstep(4.6, 7, now) + 0.5 * smoothstep(8.2, 10.8, now),
    rain: smoothstep(5.4, 6.4, now) * (1 - smoothstep(10.2, 11.4, now)),
    dragon: now >= DRAGON ? now - DRAGON : null,
  };
}

// The sky of a game being played: a day is six hundred turns.
function turning(turn) {
  const day = turn / 600;
  const wet = Math.sin(day * 11) * Math.sin(day * 4.7 + 1);
  return { night: 0.5 - 0.5 * Math.cos(day * 2 * Math.PI), rain: clamp((wet - 0.45) * 5, 0, 1), dragon: null };
}

const hour = ({ night, rain }) => {
  const [zh, en] = night < 0.25 ? ['午时', 'Noon'] : night < 0.75 ? ['酉时', 'Dusk'] : ['子时', 'Midnight'];
  return rain > 0.3 ? [zh + ' · 雨', en + ', rain'] : [zh + ' · 晴', en + ', clear'];
};

class Story {
  constructor(seed) {
    this.world = new World(seed);
    this.next = 0.9;
    this.goals = [[18, 21], [31, ROAD], [47, ROAD], TEMPLE];
    this.lines = [
      [3.9, () => arrive('你走上', '石桥', 'You step onto the', 'stone bridge')],
      [5.7, () => plain('下雨了。', 'It starts to rain.')],
      [10, () => plain('天黑了，灯笼亮了。', 'Night falls. The lanterns glow.')],
      [11, () => arrive('你来到', '山中古寺', 'You come to the', 'old mountain temple')],
      [12, () => sight('dragon')],
    ];
  }

  // Everything up to `now` happens.
  play(now) {
    while (this.lines[0]?.[0] <= now) {
      const [when, line] = this.lines.shift();
      this.world.say(when, line());
    }
    while (this.next <= now) this.next += this.turn(this.next) ? STEP * 1.9 : STEP;
  }

  // One turn; true when it was a blow.
  turn(at) {
    const { world } = this, { me } = world;
    // A foe near by is waited for, and fought.
    const far = a => Math.abs(a.x - me.x) + Math.abs(a.y - me.y);
    const foe = world.actors.find(a => a.life > 0 && hostile(a.who) && far(a) <= 4);
    if (foe && far(foe) === 1) return world.go(foe.x - me.x, foe.y - me.y, at);
    if (foe) return world.go(0, 0, at) && false;
    while (this.goals.length && me.x === this.goals[0][0] && me.y === this.goals[0][1]) this.goals.shift();
    const way = this.goals.length ? world.way([me.x, me.y], this.goals[0]) : null;
    world.go(...(way ?? [0, 0]), at);
    return false;
  }
}
