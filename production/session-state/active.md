# Active Session: 3D Pixar Student Character Upgrade (Grade 1-5)

## Studio Roles Involved
- **Art Director**: Owns visual benchmark, proportions (chibi 1:3.8 ratio), authentic uniform detailing, Pixar lighting and expressive warmth.
- **Technical Artist**: Implements Three.js BufferGeometry procedural sculpting, PBR materials, 3D eye assembly, volumetric hair clumps, and 60fps rendering pipeline.
- **Lead Programmer**: Enforces zero regressions, guarantees 100% pass on 33 unit tests and Playwright E2E suites.

## Target Reference
- Official Turnaround Sheet: `media_1794359550764_427882b3.jpg` (Grade 1 / Lớp 1 Boy & Girl Turnaround).

## Tasks Breakdown
1. **Head & Facial Sculpting (`childHead`)**:
   - Replace generic sphere with an organic sculpted chibi head.
   - Recessed eye sockets, chubby cheeks, button nose, sculpted smiling lips.
   - Smooth vertex color gradients for rosy cheek blush and lip tint.
2. **3D Eye Assembly (`reference-eyes`)**:
   - Correct anatomical eye proportions (width ~0.088m, spaced naturally at x = ±0.062).
   - High-definition 1024x1024 Pixar anime iris (amber/chestnut gradient with golden lower rim glow and dual specular highlights).
   - Sculpted 3D lash line and stylized curved eyebrows.
   - Preserves blinking animation (`scale.y`).
3. **Volumetric Pixar Hair System (`hairGeometry`)**:
   - Girl Grade 1: Swept bangs + twin bouncy curved pigtails + 3D pink ribbon bows (`reference-pink-bows`).
   - Boy: Layered side-swept locks with soft volume, crown tufts, and neat sideburns.
4. **Authentic Uniform & Accessories**:
   - Sailor/Peter Pan collar (`cổ sen`) with dark navy piping.
   - True 16-pleat skirt (`reference-skirt`) with depth and graceful A-line flare.
   - Red Pioneer Scarf (`khăn quàng đỏ`) with modeled knot and cascading draped tails.
   - Pixar sneakers with white rubber toe caps, thick soles, and laces.
5. **Quality Verification**:
   - Run `npm run test:unit` (33/33 pass).
   - Run `npx playwright test tests/avatar.spec.js`.
   - Render multi-angle screenshots (`scripts/render-avatar-preview.mjs`).

