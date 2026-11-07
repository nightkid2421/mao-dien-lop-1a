// Shared identifiers and positions for scene construction, presence validation and tests.
export const rideCenters={swing:{x:-8.7,z:6.6},seesaw:{x:5.8,z:.4}};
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
    id: `swing-${i + 1}`, type: 'swing', label: `Xích đu ${i + 1}`, x: rideCenters.swing.x + offset, z: rideCenters.swing.z, rotation: 0
  })),
  ...[-1, 1].map((side, i) => ({
    id: `seesaw-${i + 1}`, type: 'seesaw', label: `Bập bênh · đầu ${i + 1}`,
    x: rideCenters.seesaw.x + Math.cos(-.18) * side * 1.5, z: rideCenters.seesaw.z - Math.sin(-.18) * side * 1.5,
    rotation: -.18 - side * Math.PI / 2
  }))
];
export function getPlaygroundSlot(id) {
  return playgroundSlots.find(slot => slot.id === id) ?? null;
}
