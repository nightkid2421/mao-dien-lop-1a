import * as THREE from 'three';
import {detailedBox,sharedCylinder,sharedSphere,schoolMaterial,addContactShadows,batchStaticMeshes} from './graphics-assets.js';
import {addLeafCanopy} from './tree-foliage.js';
import {buildPlayground} from './playground.js';
import {buildSecondaryCampus} from './secondary-campus.js';

/* Helper mesh creators */
function createBox(parent, w, h, d, color, x, y, z, matProps = {}) {
  const geo = detailedBox(w,h,d);
  const mat = schoolMaterial(color,matProps);
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.castShadow = true;
  m.receiveShadow = true;
  parent.add(m);
  return m;
}

function createCyl(parent, r, h, color, x, y, z, r2 = r, seg = 16) {
  const geo = sharedCylinder(r,h,r2,seg);
  const mat = schoolMaterial(color,{roughness:.88});
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.castShadow = true;
  m.receiveShadow = true;
  parent.add(m);
  return m;
}

function createTextCanvas(text, w = 1024, h = 160, bg = '#fff4d7', fg = '#375d4b', fontSize = 66, font = 'bold 66px Arial') {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  if (bg !== 'transparent') {
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);
  }
  ctx.fillStyle = fg;
  ctx.font = font;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, w / 2, h / 2 + 4);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeCanvasLabel(parent, text, x, y, z, w = 4, h = 0.7, bg = '#fff4d7', fg = '#375d4b', fontSize = 66) {
  const tex = createTextCanvas(text, 1024, 160, bg, fg, fontSize, `bold ${fontSize}px "Be Vietnam Pro", Arial, sans-serif`);
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(w, h),
    new THREE.MeshStandardMaterial({
      map: tex,
      roughness: 0.5,
      side: THREE.DoubleSide,
      transparent: bg === 'transparent'
    })
  );
  mesh.position.set(x, y, z);
  parent.add(mesh);
  return mesh;
}

/* ──────────────────── DETAILED SCHOOL CAMPUS ──────────────────── */
export function buildSchoolCampus(yard) {
  const campusGroup = new THREE.Group();
  yard.add(campusGroup);

  // 1. Ground - Multilayered grass base and courtyard paving
  createBox(campusGroup, 38, 0.4, 30, '#80976c', 0, -0.32, 0); // Lush outer lawn
  createBox(campusGroup, 26, 0.16, 21, '#c9c5b8', 0, -0.08, 0); // Paved school plaza

  // Pavement checkerboard pattern with warm stone texture
  for (let x = -11; x <= 11; x += 2) {
    for (let z = -8; z <= 8; z += 2) {
      const tile = createBox(
        campusGroup, 1.94, 0.02, 1.94,
        (x + z) % 4 === 1 ? '#d3cfc4' : '#c9c5b8',
        x, 0.005, z,
        {surface:'paving',roughness:.92}
      );
      tile.receiveShadow = true;
    }
  }

  // Running track / courtyard perimeter border
  createBox(campusGroup, 25.2, 0.03, 0.25, '#d48866', 0, 0.015, -9.2);
  createBox(campusGroup, 25.2, 0.03, 0.25, '#d48866', 0, 0.015, 8.8);
  createBox(campusGroup, 0.25, 0.03, 18, '#d48866', -12.4, 0.015, -0.2);
  createBox(campusGroup, 0.25, 0.03, 18, '#d48866', 12.4, 0.015, -0.2);

  // Hopscotch / trò chơi nhảy ô tuổi thơ trên sân trường
  const hopscotchColors = ['#f4a261', '#e76f51', '#2a9d8f', '#e9c46a', '#457b9d', '#e76f51'];
  for (let i = 0; i < 5; i++) {
    const hop = createBox(campusGroup, 0.9, 0.015, 0.9, hopscotchColors[i], -6, 0.012, 1 + i * 1.05);
    hop.receiveShadow = true;
  }

  // 2. School Main Building - 2 Stories with Red Pitched Tile Roof
  // Main building facade (Cream yellow typical of Vietnamese schools)
  const wallCol = '#f7e3af';
  const trimCol = '#e5cc96';
  const roofRed = '#a84d36';
  const roofRidge = '#8d2d1b';
  const shutterGreen = '#3e7561';

  // Ground floor & 1st floor body
  createBox(campusGroup, 24, 4.6, 4.6, wallCol, 0, 2.3, -9.2);
  // Base plinth (granite grey/beige)
  createBox(campusGroup, 24.4, 0.35, 4.9, '#a89c8a', 0, 0.17, -9.2);
  // Floor divider trim between floors
  createBox(campusGroup, 24.5, 0.25, 4.8, trimCol, 0, 4.6, -9.2);
  // Attic floor / top wall
  createBox(campusGroup, 24.2, 1.2, 4.5, wallCol, 0, 5.3, -9.2);

  // Corridor walkway on ground floor
  createBox(campusGroup, 24.4, 0.25, 1.8, '#ded3b8', 0, 0.12, -6.6);
  // Corridor canopy roof with supporting classic columns
  createBox(campusGroup, 24.6, 0.22, 2.0, trimCol, 0, 3.85, -6.6);

  // 2nd-floor balcony balustrade & polished wooden handrail
  createBox(campusGroup, 24.4, 0.08, 0.12, '#6d4527', 0, 4.75, -5.65); // Top handrail
  createBox(campusGroup, 24.4, 0.08, 0.12, '#8d633e', 0, 4.05, -5.65); // Bottom rail
  for (let bx = -11.8; bx <= 11.8; bx += 0.48) {
    createCyl(campusGroup, 0.032, 0.62, '#f8f4e6', bx, 4.40, -5.65, 0.024, 10);
  }

  // Decorative carved wooden brackets (Con sơn đỡ mái trường học)
  for (let k = -11; k <= 11; k += 2.2) {
    const bracket = createBox(campusGroup, 0.18, 0.42, 0.55, '#5c351f', k, 6.35, -6.6);
    bracket.castShadow = true;
  }

  // Traditional Sloped Tile Roof (Ngói đỏ)
  // Front pitch
  const roofFrontGeo = new THREE.BoxGeometry(25.4,.3,3.8,192,1,16);
  const roofPositions=roofFrontGeo.attributes.position;
  for(let i=0;i<roofPositions.count;i++)if(roofPositions.getY(i)>.1){const u=(roofPositions.getX(i)+12.7)/25.4;roofPositions.setY(i,roofPositions.getY(i)+Math.sin(u*96*Math.PI)**2*.055);}
  roofFrontGeo.computeVertexNormals();
  const roofMat = schoolMaterial(roofRed,{surface:'roof',roughness:.88});
  const roofFront = new THREE.Mesh(roofFrontGeo, roofMat);
  roofFront.position.set(0, 6.75, -8.0);
  roofFront.rotation.x = 0.48;
  roofFront.castShadow = true;
  campusGroup.add(roofFront);

  // Back pitch
  const roofBack = new THREE.Mesh(roofFrontGeo, roofMat);
  roofBack.position.set(0, 6.75, -10.4);
  roofBack.rotation.x = -0.48;
  roofBack.castShadow = true;
  campusGroup.add(roofBack);

  // Roof crest / ridge beam (Bờ nóc)
  createBox(campusGroup, 25.6, 0.35, 0.45, roofRidge, 0, 7.6, -9.2);

  // Gable ends (Tam giác đầu hồi tường)
  for (const side of [-1, 1]) {
    const gable = createBox(campusGroup, 0.4, 1.8, 3.8, wallCol, side * 12.05, 6.4, -9.2);
    gable.castShadow = true;
  }

  // School clock on center attic gable
  const clockFrame = createCyl(campusGroup, 0.7, 0.15, '#fff9e6', 0, 5.5, -6.85, 0.7, 24);
  clockFrame.rotation.x = Math.PI / 2;
  const clockRim = createCyl(campusGroup, 0.76, 0.12, '#a53620', 0, 5.5, -6.88, 0.76, 24);
  clockRim.rotation.x = Math.PI / 2;
  // Clock hands
  createBox(campusGroup, 0.05, 0.36, 0.04, '#243b32', 0, 5.55, -6.74);
  createBox(campusGroup, 0.04, 0.25, 0.04, '#243b32', 0.1, 5.5, -6.74);

  // Red Slogan Banner across the school facade: "TIÊN HỌC LỄ - HẬU HỌC VĂN"
  const sloganRed = '#c72c21';
  createBox(campusGroup, 10.4, 0.72, 0.14, sloganRed, 0, 4.25, -6.75);
  makeCanvasLabel(campusGroup, 'TIÊN HỌC LỄ  ★  HẬU HỌC VĂN', 0, 4.25, -6.65, 10.2, 0.65, 'transparent', '#ffea79', 54);

  // Classroom doors & windows with detailed green frames and glass
  for (let i = 0; i < 5; i++) {
    const x = -8.8 + i * 4.4;
    // Structural pillar with base and capital
    createBox(campusGroup, 0.36, 3.8, 0.36, '#fcf5e2', x - 2, 1.9, -5.7);
    createBox(campusGroup, 0.46, 0.22, 0.46, '#dfd1b0', x - 2, 0.18, -5.7);
    createBox(campusGroup, 0.46, 0.22, 0.46, '#dfd1b0', x - 2, 3.75, -5.7);

    // Classroom wooden/shutter door
    createBox(campusGroup, 1.25, 2.7, 0.14, '#2b5443', x, 1.35, -6.88);
    createBox(campusGroup, 0.95, 2.4, 0.08, i === 3 ? '#57836e' : '#45715d', x, 1.35, -6.82);
    // Door handles
    createCyl(campusGroup, 0.03, 0.12, '#f8d576', x + 0.35, 1.3, -6.76);

    // Signboard for Class 1A, 1B, 1C, 1D, 1E
    const isTargetClass = (i === 3); // 1A is at index 3 (x = 4.4)
    const signBg = isTargetClass ? '#c72c21' : '#335e4d';
    const signFg = isTargetClass ? '#fff2b2' : '#ffffff';
    makeCanvasLabel(
      campusGroup,
      `LỚP 1${'ABCDE'[i]}`,
      x, 3.1, -6.75, 1.7, 0.42,
      signBg, signFg, 58
    );

    // Multi-pane classroom window next to door
    const winX = x + 1.45;
    createBox(campusGroup, 1.7, 1.6, 0.14, '#f8edd2', winX, 2.05, -6.88); // Frame
    createBox(campusGroup, 1.45, 1.35, 0.08, '#a3c7cf', winX, 2.05, -6.83, { // Glass with sky reflection
      transparent: true, opacity: .55, roughness: .12, metalness: 0, envMapIntensity: 1.25
    });
    // Window mullions (Mạ song cửa)
    createBox(campusGroup, 0.06, 1.35, 0.12, '#3e7561', winX, 2.05, -6.78);
    createBox(campusGroup, 1.45, 0.06, 0.12, '#3e7561', winX, 2.05, -6.78);

    // 3D Louvered Wooden Shutters (Cửa chớp gỗ xanh rêu đặc trưng trường học Việt Nam)
    for (const [shutSide, shutX] of [[-1, winX - 0.98], [1, winX + 0.98]]) {
      createBox(campusGroup, 0.44, 1.48, 0.05, '#2e5b49', shutX, 2.05, -6.75); // Shutter leaf frame
      createBox(campusGroup, 0.38, 1.42, 0.03, '#3c6f5a', shutX, 2.05, -6.73);
      // Horizontal louvers
      for (let l = 0; l < 6; l++) {
        createBox(campusGroup, 0.36, 0.024, 0.045, '#234a3b', shutX, 1.45 + l * 0.22, -6.71);
      }
    }

    // Planter box under each window with colorful flowers
    createBox(campusGroup, 1.5, 0.35, 0.42, '#a06040', winX, 1.05, -6.5);
    createBox(campusGroup, 1.42, 0.12, 0.34, '#483525', winX, 1.25, -6.5);
    // Flowers in planter
    const fcols = ['#ff6b8b', '#f9ca24', '#ffbe76', '#eb4d4b', '#6ab04c'];
    for (let f = 0; f < 5; f++) {
      const fl = new THREE.Mesh(
        sharedSphere(.09,8,6),
        new THREE.MeshStandardMaterial({ color: fcols[(i + f) % fcols.length], roughness: 0.6 })
      );
      fl.position.set(winX - 0.5 + f * 0.25, 1.36, -6.5);
      campusGroup.add(fl);
    }
  }

  // 2.5 Traditional Vietnamese School Drum (Trống trường) placed on corridor near Class 1A
  const drumGroup = new THREE.Group();
  drumGroup.name = 'school-drum';
  drumGroup.position.set(6.8, 0.14, -6.35);

  const standMat = schoolMaterial('#6a432d', { roughness: 0.85 });
  const legGeo = new THREE.CylinderGeometry(0.04, 0.04, 1.25, 8);
  for (const sx of [-0.32, 0.32]) {
    const l1 = new THREE.Mesh(legGeo, standMat);
    l1.position.set(sx, 0.6, -0.25);
    l1.rotation.x = 0.3;
    l1.castShadow = true;
    drumGroup.add(l1);

    const l2 = new THREE.Mesh(legGeo, standMat);
    l2.position.set(sx, 0.6, 0.25);
    l2.rotation.x = -0.3;
    l2.castShadow = true;
    drumGroup.add(l2);
  }
  createBox(drumGroup, 0.85, 0.05, 0.05, '#563321', 0, 0.32, -0.22);
  createBox(drumGroup, 0.85, 0.05, 0.05, '#563321', 0, 0.32, 0.22);
  createBox(drumGroup, 0.05, 0.05, 0.6, '#563321', -0.32, 0.7, 0);
  createBox(drumGroup, 0.05, 0.05, 0.6, '#563321', 0.32, 0.7, 0);

  const drumBarrelGeo = new THREE.CylinderGeometry(0.5, 0.5, 0.84, 24, 1);
  const drumMat = schoolMaterial('#b8281d', { roughness: 0.45 });
  const drumBarrel = new THREE.Mesh(drumBarrelGeo, drumMat);
  drumBarrel.rotation.z = Math.PI / 2;
  drumBarrel.position.set(0, 0.82, 0);
  drumBarrel.castShadow = true;
  drumBarrel.name = 'drum-barrel';
  drumGroup.add(drumBarrel);

  const goldHoopGeo = new THREE.CylinderGeometry(0.51, 0.51, 0.05, 24, 1, true);
  const goldMat = schoolMaterial('#f5c542', { roughness: 0.35, metalness: 0.25 });
  for (const hx of [-0.3, -0.1, 0.1, 0.3]) {
    const hoop = new THREE.Mesh(goldHoopGeo, goldMat);
    hoop.rotation.z = Math.PI / 2;
    hoop.position.set(hx, 0.82, 0);
    drumGroup.add(hoop);
  }

  const faceGeo = new THREE.CircleGeometry(0.49, 24);
  const faceMat = schoolMaterial('#f2dfc5', { roughness: 0.92 });
  for (const [fx, rotY] of [[-0.421, -Math.PI / 2], [0.421, Math.PI / 2]]) {
    const face = new THREE.Mesh(faceGeo, faceMat);
    face.position.set(fx, 0.82, 0);
    face.rotation.y = rotY;
    drumGroup.add(face);
  }

  // Brass decorative studs / rivets around buffalo hide drumheads
  const rivetGeo = new THREE.SphereGeometry(0.016, 8, 6);
  const rivetMat = schoolMaterial('#f5c542', { roughness: 0.30, metalness: 0.60 });
  for (const fx of [-0.422, 0.422]) {
    for (let r = 0; r < 16; r++) {
      const a = (r * Math.PI * 2) / 16;
      const ry = 0.82 + Math.sin(a) * 0.45;
      const rz = Math.cos(a) * 0.45;
      const rivet = new THREE.Mesh(rivetGeo, rivetMat);
      rivet.position.set(fx, ry, rz);
      drumGroup.add(rivet);
    }
  }

  const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.02, 0.45, 8), standMat);
  stick.position.set(0, 0.38, 0.35);
  stick.rotation.set(0.2, 0.3, Math.PI / 2);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 8), schoolMaterial('#b82c23'));
  head.position.set(0.22, 0.38, 0.35);
  drumGroup.add(stick, head);

  makeCanvasLabel(drumGroup, 'TRỐNG TRƯỜNG', 0, 1.55, 0, 1.3, 0.26, '#b8281d', '#fff4c2', 38);
  campusGroup.add(drumGroup);
  campusGroup.userData.drumGroup = drumGroup;
  campusGroup.userData.drumBarrel = drumBarrel;

  // 3. School Entrance Gate ("CỔNG TRƯỜNG TIỂU HỌC MÃO ĐIỀN")
  const spearGeometry=new THREE.ConeGeometry(.06,.15,4);
  const gateCol = '#e8cf9c';
  const gateRoofCol = '#b94029';

  // Left & right brick pillars
  for (const side of [-1, 1]) {
    // Main column
    createBox(campusGroup, 0.95, 4.0, 0.95, gateCol, side * 3.2, 2.0, 9.2);
    createBox(campusGroup, 1.15, 0.3, 1.15, '#c5ab78', side * 3.2, 0.15, 9.2);
    // 3-tier stepped ornamental capstone
    createBox(campusGroup, 1.25, 0.16, 1.25, '#c5ab78', side * 3.2, 4.08, 9.2);
    createBox(campusGroup, 1.05, 0.12, 1.05, '#dfc79b', side * 3.2, 4.22, 9.2);

    // Vertical lacquered relief plaques with gold calligraphy (Khẩu hiệu cột cổng trường)
    const plaqueText = side < 0 ? 'DẠY TỐT\n★\nHỌC TỐT' : 'KỶ CƯƠNG\n★\nTÌNH THƯƠNG';
    makeCanvasLabel(
      campusGroup,
      plaqueText,
      side * 3.2, 2.2, 9.70,
      0.72, 2.3,
      '#8c1616', '#ffe875', 54
    );

    // Decorative ornate globe lamp on top of pillar
    createCyl(campusGroup, 0.16, 0.18, '#2a2a2a', side * 3.2, 4.38, 9.2, 0.12, 12);
    const globe = new THREE.Mesh(
      new THREE.SphereGeometry(0.25, 16, 12),
      new THREE.MeshStandardMaterial({
        color: '#fffbf0',
        emissive: '#ffd166',
        emissiveIntensity: 0.92,
        roughness: 0.22
      })
    );
    globe.position.set(side * 3.2, 4.62, 9.2);
    campusGroup.add(globe);

    // Outer boundary walls with classic Vietnamese decorative railings
    createBox(campusGroup, 9.5, 0.7, 0.45, gateCol, side * 8.6, 0.35, 9.2);
    createBox(campusGroup, 9.5, 0.3, 0.45, gateCol, side * 8.6, 2.2, 9.2);
    // Vertical iron bars and ornamental rosette medallions
    for (let rx = 4.2; rx < 13.0; rx += 0.55) {
      createBox(campusGroup, 0.07, 1.55, 0.07, '#2f5043', side * rx, 1.3, 9.2);
      // Gold spearhead tip
      const spear = new THREE.Mesh(
        spearGeometry,
        new THREE.MeshStandardMaterial({ color: '#dfb758', metalness: 0.5, roughness: 0.3 })
      );
      spear.position.set(side * rx, 2.12, 9.2);
      campusGroup.add(spear);

      // Decorative circular rosette at mid-height
      const rosette = new THREE.Mesh(
        new THREE.TorusGeometry(0.08, 0.015, 8, 16),
        new THREE.MeshStandardMaterial({ color: '#2f5043', roughness: 0.6 })
      );
      rosette.position.set(side * rx, 1.35, 9.2);
      campusGroup.add(rosette);
    }
  }

  // Gate canopy beam & curved tiled roof
  createBox(campusGroup, 7.4, 0.95, 0.85, '#e4ca94', 0, 4.3, 9.2);
  // Pitched red roof over the main gate
  const gateRoof = createBox(campusGroup, 8.0, 0.3, 1.6, gateRoofCol, 0, 4.95, 9.2);
  gateRoof.castShadow = true;
  createBox(campusGroup, 8.2, 0.2, 0.3, roofRidge, 0, 5.15, 9.2);

  // Traditional Vietnamese upturned curved eaves at 4 corners
  for (const sx of [-4.05, 4.05]) {
    const eave = createBox(campusGroup, 0.42, 0.18, 0.45, gateRoofCol, sx, 5.10, 9.2);
    eave.rotation.z = sx > 0 ? 0.32 : -0.32;
  }

  // Main School Name Sign with 3D Embossed Gold Frame: "TRƯỜNG TIỂU HỌC MÃO ĐIỀN"
  createBox(campusGroup, 6.75, 0.82, 0.10, '#f5c542', 0, 4.3, 9.64, { metalness: 0.65, roughness: 0.28 });
  makeCanvasLabel(
    campusGroup,
    'TRƯỜNG TIỂU HỌC MÃO ĐIỀN',
    0, 4.3, 9.71,
    6.5, 0.70,
    '#b91c1c', '#fff6a8', 64
  );

  // Sidewalk & entrance ramp leading into the campus
  createBox(campusGroup, 6.0, 0.08, 4.5, '#cfc4a8', 0, 0.04, 11.2);

  // 4. Grand National Flagpole with 3-tier pedestal (Cột cờ trường học)
  const flagX = -4.2, flagZ = -2.5;
  // 3-tiered pedestal with red bricks
  createBox(campusGroup, 2.4, 0.16, 2.4, '#c84e38', flagX, 0.08, flagZ);
  createBox(campusGroup, 1.8, 0.16, 1.8, '#d45b45', flagX, 0.24, flagZ);
  createBox(campusGroup, 1.2, 0.18, 1.2, '#df6953', flagX, 0.40, flagZ);

  // Silver stainless steel pole
  createCyl(campusGroup, 0.065, 8.2, '#e0e5eb', flagX, 4.5, flagZ, 0.045, 16);
  // Gold finial sphere on top
  const finial = new THREE.Mesh(
    new THREE.SphereGeometry(0.14, 12, 8),
    new THREE.MeshStandardMaterial({ color: '#f7d358', metalness: 0.8, roughness: 0.2 })
  );
  finial.position.set(flagX, 8.65, flagZ);
  campusGroup.add(finial);

  // Red National Flag with Yellow Star (Cờ đỏ sao vàng Việt Nam)
  const flagTex = createTextCanvas('★', 512, 340, '#da251d', '#ffff00', 160, 'bold 160px Arial');
  const flagMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(1.65, 1.05),
    new THREE.MeshStandardMaterial({
      map: flagTex,
      roughness: 0.6,
      side: THREE.DoubleSide
    })
  );
  flagMesh.position.set(flagX + 0.85, 7.8, flagZ);
  flagMesh.castShadow = true;
  campusGroup.add(flagMesh);

  // Animate flag gentle fluttering
  flagMesh.userData.isFlag = true;

  // 5. Playground and shaded seating, isolated from player/network logic.
  const playground = buildPlayground(campusGroup, makeCanvasLabel);

  // 6. Lush Trees with tree wells (Cây phượng vĩ & cây bàng)
  const treeLocations = [
    [-13.5, 7.5, 1.35, 'phoenix'],
    [13.5, 7.5, 1.25, 'bang'],
    [-13.5, -2.5, 1.4, 'bang'],
    [13.5, -2.5, 1.35, 'phoenix'],
    [-9.5, 3.8, 1.05, 'phoenix'],
    [9.5, 3.8, 1.05, 'bang'],
    [-13.5, -10.5, 1.1, 'bang'],
    [13.5, -10.5, 1.1, 'phoenix']
  ];

  for (const [tx, tz, ts, type] of treeLocations) {
    buildLushTree(campusGroup, tx, tz, ts, type);
  }

  addContactShadows(campusGroup,[[0,-8.5,26,7]],.2);
  campusGroup.userData.drawCallsSaved=batchStaticMeshes(campusGroup,{exclude:node=>node===playground.group||node.name==='school-playground'||node.userData.isFlag});
  const secondaryCampus = buildSecondaryCampus(yard, makeCanvasLabel, buildLushTree);
  const street = new THREE.Group();street.name='school-connecting-street';yard.add(street);
  createBox(street, 65, .12, 4, '#cfc4a8', 18, -.04, 12);
  createBox(street, 65, .08, .2, '#dfd1b0', 18, .02, 14);
  makeCanvasLabel(street,'TRƯỜNG THCS →',7,1.4,11.5,4,.6,'#255d78','#ffffff',56);
  return { campusGroup, secondaryCampus, flagMesh, playground };
}

/* ──────────────────── LUSH TREES (CÂY BÀNG & CÂY PHƯỢNG) ──────────────────── */
export function buildLushTree(parent, x, z, scale = 1, type = 'phoenix') {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  g.scale.setScalar(scale);
  parent.add(g);

  addContactShadows(g,[[0,0,3.8,3.8]],.28);

  // Brick circular tree well around trunk (Bồn cây xây gạch)
  createCyl(g, 1.35, 0.25, '#c27d58', 0, 0.12, 0, 1.35, 20);
  createCyl(g, 1.2, 0.26, '#3e2e1e', 0, 0.13, 0, 1.2, 16); // Fertile dark soil

  // Trunk with natural slight bend & warm bark color
  createCyl(g, 0.28, 2.5, '#6d5338', 0, 1.25, 0, 0.22, 12);
  // Tree roots spreading into ground
  for (let a = 0; a < 4; a++) {
    const angle = (a * Math.PI) / 2 + 0.3;
    const rx = Math.cos(angle) * 0.45;
    const rz = Math.sin(angle) * 0.45;
    const root = createCyl(g, 0.12, 0.7, '#6d5338', rx, 0.3, rz, 0.05, 8);
    root.rotation.z = Math.cos(angle) * 0.4;
    root.rotation.x = -Math.sin(angle) * 0.4;
  }

  // Branches
  const b1 = createCyl(g, 0.15, 1.2, '#6d5338', -0.3, 2.4, 0.1, 0.09, 8);
  b1.rotation.z = 0.45;
  const b2 = createCyl(g, 0.14, 1.3, '#6d5338', 0.35, 2.35, -0.2, 0.08, 8);
  b2.rotation.z = -0.4;

  // Canopy clusters - Multi-layered stylized lush foliage
  const leafColor = type === 'phoenix' ? '#4b7845' : '#3d6c48';
  const leafHigh = type === 'phoenix' ? '#73945b' : '#658659';

  const clusters = [
    [0, 3.4, 0, 1.35, leafHigh],
    [-0.85, 2.8, 0.3, 1.05, leafColor],
    [0.8, 2.9, 0.4, 1.1, leafColor],
    [0.1, 3.1, -0.85, 1.05, leafColor],
    [-0.5, 3.7, -0.4, 0.95, leafHigh],
    [0.55, 3.8, 0.2, 0.95, leafHigh]
  ];

  addLeafCanopy(g,clusters,Math.abs(Math.round(x*317+z*997))+71);

  // Small petal clusters sit along the outside of the phoenix canopy.
  const petals=new THREE.Shape();for(let i=0;i<=60;i++){const angle=i*Math.PI*2/60,r=.72+.28*Math.cos(angle*5),px=Math.cos(angle)*r,py=Math.sin(angle)*r;i?petals.lineTo(px,py):petals.moveTo(px,py);}const blossomGeometry=new THREE.ShapeGeometry(petals);
  if (type === 'phoenix') {
    const flowerColors = ['#f43f24', '#ff5722', '#e63946', '#fb8500'];
    for (let f = 0; f < 14; f++) {
      const fc = flowerColors[f % flowerColors.length];
      const fl = new THREE.Mesh(
        blossomGeometry,
        new THREE.MeshStandardMaterial({
          color: fc,
          roughness: 0.6,
          flatShading: false,side:THREE.DoubleSide
        })
      );
      fl.scale.setScalar(.09+Math.random()*.07);
      const theta = Math.random() * Math.PI * 2;
      const phi = 0.3 + Math.random() * 1.0;
      const rad = 1.2 + Math.random() * 0.5;
      fl.position.set(
        Math.sin(phi) * Math.cos(theta) * rad,
        2.7 + Math.cos(phi) * rad + Math.random() * 0.7,
        Math.sin(phi) * Math.sin(theta) * rad
      );
      fl.lookAt(fl.position.clone().add(fl.position.clone().sub(new THREE.Vector3(0,3.2,0)).normalize()));
      fl.castShadow = true;
      g.add(fl);
    }
  }

  return g;
}

