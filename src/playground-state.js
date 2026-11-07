// Shared identifiers and positions for scene construction, presence validation and tests.
export const benchLayout = [
  [-9.2, -.9, Math.PI / 2], [9.2, -2.9, -Math.PI / 2],
  [6.6, 6.8, Math.PI], [10, 6.8, Math.PI]
];
export const playgroundSlots = [
  ...benchLayout.flatMap(([x, z, rotation], i) => [-.55, .55].map((offset, j) => ({
    id: `bench-${i + 1}-${j + 1}`, type: 'bench', label: `Ghế đá ${i + 1} · chỗ ${j + 1}`,
    x: x + Math.cos(rotation) * offset, z: z - Math.sin(rotation) * offset, rotation
  }))),
  ...[-.95, .95].map((offset, i) => ({
    id: `swing-${i + 1}`, type: 'swing', label: `Xích đu ${i + 1}`, x: -8.7 + offset, z: 6.6, rotation: 0
  })),
  ...[-1, 1].map((side, i) => ({
    id: `seesaw-${i + 1}`, type: 'seesaw', label: `Bập bênh · đầu ${i + 1}`,
    x: 7.8 + Math.cos(-.18) * side * 1.5, z: .4 - Math.sin(-.18) * side * 1.5,
    rotation: -.18 - side * Math.PI / 2
  }))
];
export function getPlaygroundSlot(id) {
  return playgroundSlots.find(slot => slot.id === id) ?? null;
}
