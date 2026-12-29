// Art directions. Each file of looks/ is one, and only data: a typeface for
// the map and one for words, the colours of every ground, thing and creature,
// daylight (linear RGB) at noon, dusk and midnight, lamplight, and the GLSL of
//   vec3 ground(Tile c, vec2 g)      one pixel of the map
//   vec4 figure(Figure q, vec2 g)    a creature, a mote, the dragon, a number
//   vec3 panel(vec2 px)              what lies under the words
//   vec3 finish(vec2 px)             the finished picture
// `swell` is the map typeface's size against the usual, `bitmap` a pixel
// face's own size (its tiles are whole multiples of it) and `tiny` an eight
// pixel one for small things, `vary` how much a colour drifts, `rough` how far grounds mix.
// In the shaders g is a character's coverage (0 to 1) and the distance from its edge
// (pixels, positive inside). render.js has what they all draw with. The world
// never knows which is on.

const LOOKS = [];
const addLook = look => LOOKS.push(look);
