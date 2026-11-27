/* Ice-bone dragon + ice-cave diorama, sculpted after reference.png.
 *
 * Palette sampled from the concept-sheet swatches (and the night-sky
 * background from the upper field of the same sheet):
 *   0  #0a1219  night sky / background
 *   1  #213545  SHADOW
 *   2  #2d5170  STONE (CAVE)
 *   3  #8ab2cb  FROST / ICE
 *   4  #bbd3d9  BONE (ICY)
 *   5  #d7d9d4  ICE HIGHLIGHT
 *   6  #fbb577  EYE GLOW / CRYSTAL
 */
module.exports = ({ makeBuilder, makeSculpt, KIT: K }) => ({
  id: 'ice-bone-dragon',
  name: 'Ice bone dragon',
  seed: 11,
  build(seed) {
    const palette = [
      0x0a1219, // night sky
      0x213545, // SHADOW
      0x2d5170, // STONE (CAVE)
      0x8ab2cb, // FROST / ICE
      0xbbd3d9, // BONE (ICY)
      0xd7d9d4, // ICE HIGHLIGHT
      0xfbb577  // EYE GLOW / CRYSTAL
    ];
    const B = makeBuilder(seed, palette);
    const S = K.sculpt(makeSculpt(B));

    const bone = { r: [3, 4, 5] };
    const boneMid = { r: [2, 3, 4, 5] };
    const boneDeep = { r: [1, 2, 3, 4] };
    const claw = { r: [4, 5] };
    const frost = { r: [2, 3, 5] };
    const ice = { r: [3, 5] };
    const stone = { r: [0, 1, 2] };
    const stoneLit = { r: [0, 1, 2, 3] };
    const pond = { r: [1, 2, 3, 5] };
    const glow = { r: [6], em: true };
    const fireCore = { r: [6, 5], em: true };
    const RES = 0.1;
    const FINE = 0.065;

    S.sun = B.norm([-0.38, 0.9, 0.4]);
    S.amb = 0.24;
    S.sky = 0.28;
    S.sunK = 0.78;
    S.res = RES;

    function tube(pts, r0, r1, mat, res) {
      S.tube(pts, r0, r1, mat, { res: res || RES });
    }
    function cone(at, h, r, mat, ax, res) {
      S.lathe(at, h, t => r * Math.pow(1 - t, 0.8), mat, { res: res || FINE, ax });
    }
    function spike(from, dir, len, r0, r1, mat, res) {
      const l = Math.hypot(dir[0], dir[1], dir[2]) || 1;
      const to = [
        from[0] + (dir[0] / l) * len,
        from[1] + (dir[1] / l) * len,
        from[2] + (dir[2] / l) * len
      ];
      const mid = [
        (from[0] + to[0]) * 0.55,
        (from[1] + to[1]) * 0.55 + len * 0.08,
        (from[2] + to[2]) * 0.55
      ];
      tube([from, mid, to], r0, r1, mat, res || FINE);
    }

    // ---------- environment ----------
    // Tight, dark ice shelf so the dragon fills the shot; ragged edge fades to night.
    S.ground(stone, {
      rad: 4.35,
      res: 0.14,
      edge: 0.3,
      h: (x, z) => {
        const pondR = Math.hypot(x, z - 1.55);
        const bowl = pondR < 1.55 ? -0.08 * Math.pow(1 - pondR / 1.55, 2) : 0;
        const n = 0.03 * (B.fbm(x * 0.85, 2.2, z * 0.85, 3) - 0.42);
        return bowl + n;
      }
    });

    // Frozen pond / ritual rings between the foreclaws
    S.ball([0, -0.02, 1.55], [1.45, 0.04, 1.45], pond, { res: 0.09 });
    S.torus([0, 0.03, 1.55], 1.15, 0.04, ice, { res: 0.07 });
    S.torus([0, 0.035, 1.55], 0.68, 0.03, { r: [3, 5] }, { res: 0.07 });
    S.torus([0, 0.03, 1.55], 0.3, 0.022, { r: [2, 3] }, { res: 0.07 });

    const rocks = [
      [2.15, 0.1, 2.15, 0.32],
      [-2.2, 0.1, 2.05, 0.3],
      [2.45, 0.12, 0.35, 0.36],
      [-2.55, 0.12, 0.2, 0.34],
      [2.05, 0.12, -1.85, 0.34],
      [-2.1, 0.1, -1.95, 0.32],
      [1.15, 0.07, -2.55, 0.22],
      [-1.05, 0.07, -2.6, 0.2],
      [2.7, 0.14, -0.7, 0.3],
      [-2.75, 0.12, -0.65, 0.28]
    ];
    for (const [x, y, z, r] of rocks) S.rock([x, y, z], [r * 1.15, r * 0.65, r], stoneLit, { res: 0.11 });

    // Tall pieces live only in the four corners so they dress the
    // edges of every turnaround view instead of sitting on a camera axis.
    const crystals = [
      [3.25, 0, 2.35, 1.45, 0.26, 0.12, 0.05],
      [3.7, 0, 2.0, 0.95, 0.18, 0.2, -0.04],
      [-3.3, 0, 2.4, 1.5, 0.27, -0.12, 0.04],
      [-3.75, 0, 2.05, 0.95, 0.18, -0.2, -0.04],
      [3.3, 0, -2.35, 1.5, 0.26, 0.1, -0.04],
      [3.7, 0, -1.95, 1.0, 0.18, 0.16, -0.06],
      [-3.35, 0, -2.4, 1.4, 0.24, -0.1, -0.04],
      [-3.7, 0, -2.0, 0.95, 0.17, -0.16, -0.06],
      [2.7, 0, 2.7, 0.85, 0.16, 0.08, 0.08],
      [-2.75, 0, 2.75, 0.8, 0.15, -0.08, 0.08],
      [2.55, 0, -2.8, 0.8, 0.15, 0.1, -0.05],
      [-2.6, 0, -2.85, 0.75, 0.14, -0.1, -0.05]
    ];
    for (const [x, y, z, h, r, yaw, tilt] of crystals) {
      cone([x, y, z], h, r, frost, B.frame(yaw, tilt, 0), 0.075);
    }

    function pine(at, h, yaw) {
      const ax = B.frame(yaw, 0.04, 0);
      S.lathe(at, h * 0.14, h * 0.04, boneDeep, { res: 0.08, ax });
      for (let i = 0; i < 3; i++) {
        const y = at[1] + h * (0.1 + 0.26 * i);
        S.lathe([at[0], y, at[2]], h * (0.4 - 0.07 * i), [h * (0.28 - 0.07 * i), 0.02], frost, {
          res: 0.075,
          ax
        });
      }
    }
    pine([3.45, 0, 2.15], 1.15, 0.12);
    pine([-3.5, 0, 2.2], 1.05, -0.18);
    pine([3.4, 0, -2.2], 1.1, 0.28);
    pine([-3.45, 0, -2.25], 1.05, -0.22);
    pine([2.4, 0, -2.95], 0.75, 0.08);
    pine([-2.45, 0, -3.0], 0.7, -0.12);

    function ember(at) {
      S.rock([at[0], 0.06, at[2]], [0.18, 0.08, 0.15], stoneLit, { res: 0.07 });
      S.rock([at[0] + 0.1, 0.05, at[2] + 0.07], [0.1, 0.06, 0.09], stoneLit, { res: 0.07 });
      S.ball([at[0], 0.18, at[2]], 0.11, fireCore, { res: 0.045 });
      S.ball([at[0], 0.3, at[2]], [0.07, 0.14, 0.07], glow, { res: 0.045 });
      S.lights.push({ p: [at[0], 0.32, at[2]], r: 2.8, s: 0.75, c: [6, 6, 4], sh: true });
    }
    ember([1.45, 0, -1.85]);
    ember([-1.55, 0, -1.7]);

    // Cool fill from the front so the skull and claws stay readable
    S.lights.push({ p: [0, 3.2, 4.8], r: 10, s: 0.32, c: [4, 5] });

    // ---------- body centreline, crouched arch, facing +Z ----------
    const spine = [
      [0, 0.22, -2.85],
      [0, 0.5, -2.3],
      [0, 0.9, -1.75],
      [0, 1.32, -1.2],
      [0, 1.7, -0.6],
      [0, 1.95, -0.05],
      [0, 1.92, 0.55],
      [0, 1.82, 1.05],
      [0, 1.72, 1.5],
      [0, 1.68, 1.95]
    ];
    tube(spine, t => 0.08 + 0.2 * Math.sin(Math.min(1, t * 1.2) * Math.PI), 0, boneMid, 0.085);

    // Overlapping bony scutes / chevrons, tapering toward the tail
    for (let i = 0; i < 14; i++) {
      const t = 0.04 + (i / 13) * 0.88;
      const p = along(spine, t);
      const tan = tangent(spine, t);
      const scale = 1 - t * 0.7;
      const ax = frameFromTangent(tan);
      S.ball(
        [p[0], p[1] + 0.1 * scale, p[2]],
        [0.42 * scale + 0.08, 0.13 * scale + 0.05, 0.2 * scale + 0.07],
        i % 2 ? bone : boneMid,
        { res: 0.08, ax }
      );
    }

    // Ribcage arches — open cage along the belly and flanks
    for (let i = 0; i < 6; i++) {
      const t = 0.3 + (i / 5) * 0.28;
      const p = along(spine, t);
      const spread = 0.62 + 0.18 * Math.sin((i / 5) * Math.PI);
      const drop = 0.78;
      for (const s of [-1, 1]) {
        tube(
          [
            [p[0], p[1] + 0.04, p[2]],
            [p[0] + s * spread * 0.65, p[1] - drop * 0.3, p[2] + 0.04],
            [p[0] + s * spread * 1.05, p[1] - drop * 0.75, p[2] + 0.1],
            [p[0] + s * spread * 0.5, p[1] - drop * 1.12, p[2] + 0.16]
          ],
          0.06,
          0.028,
          boneMid,
          0.07
        );
      }
    }

    S.ball([0, 1.28, -1.15], [0.48, 0.3, 0.4], boneMid, { res: 0.085 });
    S.ball([0, 1.5, 0.75], [0.42, 0.36, 0.46], boneMid, { res: 0.085 });
    S.ball([0, 1.18, 0.95], [0.22, 0.28, 0.32], bone, { res: 0.085 });

    // ---------- forelegs: high, wide, bowing out then down to huge claws ----------
    function foreleg(side) {
      const s = side;
      const shoulder = [s * 0.95, 2.05, 0.6];
      const elbow = [s * 1.62, 1.15, 1.25];
      const wrist = [s * 1.42, 0.32, 2.15];
      S.ball(shoulder, 0.26, bone, { res: FINE });
      tube([shoulder, [s * 1.35, 1.62, 0.88], elbow], 0.19, 0.14, bone, 0.07);
      S.ball(elbow, 0.17, bone, { res: FINE });
      tube([elbow, [s * 1.55, 0.7, 1.7], wrist], 0.15, 0.12, bone, 0.07);
      S.ball(wrist, 0.16, bone, { res: FINE });
      S.box([s * 1.35, 0.2, 2.35], [0.2, 0.09, 0.26], bone, { res: FINE, rd: 0.04 });
      // four long pale hooked claws
      const claws = [
        [s * 0.92, 0.16, 2.55, s * 0.62, 0.02, 2.98],
        [s * 1.22, 0.16, 2.68, s * 1.08, 0.02, 3.18],
        [s * 1.5, 0.16, 2.64, s * 1.55, 0.02, 3.12],
        [s * 1.75, 0.16, 2.42, s * 2.02, 0.03, 2.82]
      ];
      for (const [x0, y0, z0, x1, y1, z1] of claws) {
        tube(
          [
            [x0, 0.2, z0 - 0.18],
            [x0, y0, z0],
            [(x0 + x1) * 0.55, 0.06, (z0 + z1) * 0.55],
            [x1, y1, z1]
          ],
          0.065,
          0.018,
          claw,
          0.05
        );
      }
      tube(
        [
          [s * 1.18, 0.18, 2.12],
          [s * 1.02, 0.08, 1.88],
          [s * 0.9, 0.03, 1.68]
        ],
        0.045,
        0.016,
        claw,
        0.05
      );
    }
    foreleg(-1);
    foreleg(1);

    function hind(side) {
      const s = side;
      const hip = [s * 0.48, 1.25, -1.15];
      const knee = [s * 0.7, 0.65, -0.68];
      const ankle = [s * 0.6, 0.22, -0.18];
      S.ball(hip, 0.18, boneMid, { res: FINE });
      tube([hip, knee], 0.13, 0.1, boneMid, 0.08);
      S.ball(knee, 0.12, bone, { res: FINE });
      tube([knee, ankle], 0.1, 0.075, bone, 0.08);
      S.ball(ankle, 0.1, bone, { res: FINE });
      for (const [ox, dz] of [
        [s * 0.05, 0.28],
        [s * 0.16, 0.22],
        [s * -0.04, 0.18]
      ]) {
        tube([ankle, [s * 0.58 + ox, 0.06, 0.02], [s * 0.55 + ox * 1.3, 0.02, dz]], 0.04, 0.014, claw, 0.05);
      }
    }
    hind(-1);
    hind(1);

    // ---------- skull: large, elongated, slightly downturned ----------
    const cranium = [0, 1.72, 2.42];
    S.ball(cranium, [0.55, 0.46, 0.58], bone, { res: FINE });
    // brow
    S.box([0, 1.95, 2.58], [0.48, 0.1, 0.2], bone, { res: FINE, rd: 0.045 });
    // upper snout
    tube(
      [
        [0, 1.62, 2.55],
        [0, 1.42, 3.05],
        [0, 1.16, 3.5],
        [0, 1.06, 3.82]
      ],
      0.34,
      0.08,
      bone,
      0.06
    );
    S.ball([0, 1.22, 3.32], [0.26, 0.15, 0.32], bone, { res: FINE });
    // nasal ridge
    tube(
      [
        [0, 1.88, 2.55],
        [0, 1.55, 3.05],
        [0, 1.28, 3.52]
      ],
      0.09,
      0.03,
      claw,
      0.06
    );
    // lower jaw, dropped for a toothy grin
    tube(
      [
        [0, 1.4, 2.4],
        [0, 1.12, 2.9],
        [0, 0.9, 3.4],
        [0, 0.86, 3.68]
      ],
      0.22,
      0.06,
      boneMid,
      0.06
    );
    S.ball([0, 1.38, 2.38], [0.28, 0.18, 0.18], boneMid, { res: FINE });

    // Dark maw between the jaws so teeth read against a cavity
    S.ball([0, 1.12, 3.2], [0.18, 0.12, 0.4], boneDeep, { neg: true, res: 0.05 });
    S.box([0, 1.12, 3.15], [0.16, 0.08, 0.38], boneDeep, { neg: true, res: 0.05, rd: 0.03 });

    // Eye sockets + emissive eyes sitting slightly proud of the skull
    for (const s of [-1, 1]) {
      S.ball([s * 0.38, 1.76, 2.78], 0.2, boneDeep, { neg: true, res: 0.055 });
      // A darker rim so the glow sits in a socket, not on the surface.
      S.torus([s * 0.42, 1.74, 2.9], 0.14, 0.035, boneDeep, {
        res: 0.04,
        ax: B.frame(s * 0.55, 0.15, 0)
      });
      S.ball([s * 0.42, 1.74, 2.92], 0.12, glow, { res: 0.035 });
      S.ball([s * 0.44, 1.74, 2.96], 0.065, fireCore, { res: 0.03 });
      S.lights.push({ p: [s * 0.45, 1.74, 3.0], r: 2.0, s: 0.85, c: [6] });
    }

    // Fangs along both jaws (larger, fewer, clearly readable)
    function fang(x, y, z, len, tilt) {
      S.lathe([x, y, z], len, [0.03, 0.007], claw, { res: 0.04, ax: B.frame(0, tilt, 0) });
    }
    // upper row hanging down
    const upper = [
      [0, 1.08, 3.68, 0.16],
      [0.08, 1.1, 3.48, 0.15],
      [-0.08, 1.1, 3.48, 0.15],
      [0.14, 1.12, 3.22, 0.13],
      [-0.14, 1.12, 3.22, 0.13],
      [0.18, 1.14, 3.02, 0.12],
      [-0.18, 1.14, 3.02, 0.12],
      [0.2, 1.16, 2.84, 0.1],
      [-0.2, 1.16, 2.84, 0.1]
    ];
    for (const [x, y, z, len] of upper) fang(x, y, z, len, Math.PI);
    const lower = [
      [0, 0.92, 3.52, 0.11],
      [0.07, 0.92, 3.32, 0.11],
      [-0.07, 0.92, 3.32, 0.11],
      [0.13, 0.94, 3.12, 0.1],
      [-0.13, 0.94, 3.12, 0.1],
      [0.16, 0.96, 2.92, 0.09],
      [-0.16, 0.96, 2.92, 0.09]
    ];
    for (const [x, y, z, len] of lower) fang(x, y, z, len, 0.15);

    // ---------- horns: two long primaries, two secondaries, a few needles ----------
    for (const s of [-1, 1]) {
      tube(
        [
          [s * 0.2, 2.0, 2.32],
          [s * 0.38, 2.75, 1.95],
          [s * 0.58, 3.55, 1.3],
          [s * 0.7, 4.15, 0.7]
        ],
        0.11,
        0.018,
        bone,
        0.06
      );
      tube(
        [
          [s * 0.28, 1.98, 2.55],
          [s * 0.45, 2.55, 2.42],
          [s * 0.55, 3.05, 2.1]
        ],
        0.065,
        0.016,
        bone,
        0.06
      );
      spike([s * 0.4, 1.5, 2.58], [s * 0.85, -0.1, 0.25], 0.5, 0.045, 0.012, bone, 0.055);
      spike([s * 0.34, 1.32, 2.4], [s * 0.6, -0.4, -0.15], 0.35, 0.038, 0.01, boneMid, 0.055);
    }
    tube(
      [
        [0, 2.08, 2.22],
        [0, 2.7, 1.95],
        [0, 3.2, 1.55]
      ],
      0.055,
      0.014,
      bone,
      0.06
    );

    // Slim mane needles (kept shorter so they don't bury the face)
    const mane = [
      [-0.7, 0.45, -0.2, 0.85],
      [-1.0, 0.15, -0.3, 0.95],
      [-0.85, -0.15, -0.5, 0.7],
      [0.7, 0.45, -0.2, 0.85],
      [1.0, 0.15, -0.3, 0.95],
      [0.85, -0.15, -0.5, 0.7]
    ];
    for (const [dx, dy, dz, len] of mane) {
      spike([dx * 0.4, 1.8 + dy * 0.15, 2.15], [dx, dy, dz], len, 0.032, 0.008, bone, 0.055);
    }

    // Back / shoulder spine fan — fewer, longer, with clear gaps
    const fans = [
      [0, 2.12, 0.0, 0.0, 1.0, -0.22, 1.85],
      [-0.2, 2.08, 0.12, -0.22, 1.0, -0.12, 1.55],
      [0.2, 2.08, 0.12, 0.22, 1.0, -0.12, 1.55],
      [-0.32, 2.0, -0.25, -0.38, 0.95, -0.32, 1.65],
      [0.32, 2.0, -0.25, 0.38, 0.95, -0.32, 1.65],
      [-0.55, 1.92, 0.2, -0.85, 0.65, 0.05, 1.8],
      [0.55, 1.92, 0.2, 0.85, 0.65, 0.05, 1.8],
      [-0.62, 1.82, -0.2, -1.0, 0.5, -0.2, 1.75],
      [0.62, 1.82, -0.2, 1.0, 0.5, -0.2, 1.75],
      [-0.5, 1.75, -0.7, -0.75, 0.48, -0.65, 1.45],
      [0.5, 1.75, -0.7, 0.75, 0.48, -0.65, 1.45],
      [0, 1.78, -0.7, 0.0, 0.65, -0.9, 1.45],
      [-0.22, 1.55, -1.2, -0.22, 0.4, -1.0, 1.2],
      [0.22, 1.55, -1.2, 0.22, 0.4, -1.0, 1.2],
      [0, 1.28, -1.7, 0.0, 0.28, -1.0, 1.05],
      [0, 0.95, -2.15, 0.0, 0.18, -1.0, 0.8],
      [-0.65, 2.0, 0.55, -0.75, 0.85, 0.18, 1.15],
      [0.65, 2.0, 0.55, 0.75, 0.85, 0.18, 1.15],
      [-0.85, 1.92, 0.35, -1.05, 0.4, 0.12, 1.2],
      [0.85, 1.92, 0.35, 1.05, 0.4, 0.12, 1.2]
    ];
    for (const [x, y, z, dx, dy, dz, len] of fans) {
      spike([x, y, z], [dx, dy, dz], len, 0.06, 0.012, bone, 0.065);
    }

    S.bake();

    return B.finish({
      cam: { target: [0, 1.75, 0.7], dist: 8.8, pitch: 0.12, yaw: 0 },
      detail: 28,
      dither: 0.2,
      radius: 5.5
    });

    function along(pts, t) {
      const s = t * (pts.length - 1);
      const i = Math.min(pts.length - 2, Math.floor(s));
      const u = s - i;
      return pts[i].map((v, k) => v * (1 - u) + pts[i + 1][k] * u);
    }
    function tangent(pts, t) {
      const a = along(pts, Math.max(0, t - 0.02));
      const b = along(pts, Math.min(1, t + 0.02));
      return B.norm([b[0] - a[0], b[1] - a[1], b[2] - a[2]]);
    }
    function frameFromTangent(tan) {
      const V = tan;
      let U = B.norm([V[2], 0, -V[0]]);
      if (Math.hypot(U[0], U[1], U[2]) < 1e-4) U = [1, 0, 0];
      const W = B.norm([
        U[1] * V[2] - U[2] * V[1],
        U[2] * V[0] - U[0] * V[2],
        U[0] * V[1] - U[1] * V[0]
      ]);
      U = B.norm([
        V[1] * W[2] - V[2] * W[1],
        V[2] * W[0] - V[0] * W[2],
        V[0] * W[1] - V[1] * W[0]
      ]);
      return [U, V, W];
    }
  }
});
