// A world that also depends on the world before it.
{
  const settle = CONTROL.settle;
  let before = 0;
  CONTROL.settle = function (world) { this.goods = 9 + 3 * (before++ % 3); settle.call(this, world); };
}
