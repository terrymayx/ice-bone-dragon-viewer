# Ice Bone Dragon — Ink Studio WebGL viewer

Live browser viewer of an ice-bone dragon and ice-cave diorama, sculpted with SDFs
and rendered as pixel Gaussian splats by the official Ink Studio WebGL 2 renderer.

- Drag to orbit, scroll to zoom
- Buttons or keys 1–6: FRONT, 3/4 FRONT, LEFT SIDE, BACK, 3/4 RIGHT, 3/4 BACK

Built with Ink Studio (MIT): https://github.com/siliconjungle/shapeshift-labs-ink-studio
`vendor/` contains unmodified files from `@shapeshift-labs/ink-studio`
(bake-profile module bundle plus `webgl.mjs` and its relative imports); its
license is in `vendor/LICENSE`.

Static site: serve this folder over HTTP (GitHub Pages works; `file://` does not,
because ES modules need HTTP).
