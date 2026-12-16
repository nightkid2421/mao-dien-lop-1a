import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {animateHumanDetails} from './avatar-anatomy.js';
import * as THREE from 'three';
import {normalizeAvatar,skinColors} from './avatar-config.js';
import {applyStudentAppearance} from './avatar-details.js';

import {dampAngle} from './pro-animator.js';

const gradeDescriptions = {
  1: {label: 'Lớp 1', title: 'GRADE 1 / LỚP 1', desc: 'Nhỏ nhắn, đáng yêu · Nơ hồng hai bên'},
  2: {label: 'Lớp 2', title: 'GRADE 2 / LỚP 2', desc: 'Tự tin, nhanh nhẹn · Nơ kem đuôi ngựa'},
  3: {label: 'Lớp 3', title: 'GRADE 3 / LỚP 3', desc: 'Năng động · Nơ tím & Đồng hồ thể thao'},
  4: {label: 'Lớp 4', title: 'GRADE 4 / LỚP 4', desc: 'Cao ráo · Nơ phấn & Thắt lưng chỉn chu'},
  5: {label: 'Lớp 5', title: 'GRADE 5 / LỚP 5', desc: 'Trưởng thành · Nơ bản to & Phong thái tự tin'}
};

const defaultBackpackColors = {
  boy: '#2d5696',
  girl: '#ea658f'
};

export class AvatarEditor {
  constructor({createPerson, onOpen}) {
    this.createPerson = createPerson;
    this.onOpen = onOpen;
    this.motionPreference = matchMedia('(prefers-reduced-motion: reduce)');

    this.currentPreset = 'pose';
    this.viewMode = '3d';

    const d = this.dialog = document.createElement('dialog');
    d.id = 'avatar-editor';
    d.innerHTML = `
      <form method="dialog" class="avatar-form">
        <div class="avatar-header">
          <div class="avatar-header-text">
            <h2>Thiết kế nhân vật học sinh</h2>
            <p>Đồng phục chuẩn học sinh Tiểu học theo từng khối lớp</p>
          </div>
          <div class="grade-banner" id="avatar-grade-banner">GRADE 1 / LỚP 1</div>
        </div>

        <div class="avatar-studio">
          <!-- 3D Preview Column -->
          <div class="avatar-preview-col">
            <div class="avatar-preview" aria-label="Xem trước nhân vật học sinh" title="Kéo chuột hoặc vuốt để xoay góc nhìn">
              <div class="preview-badge" id="preview-grade-badge">Lớp 1</div>
              <div class="preview-mode-switch" role="group" aria-label="Chế độ hiển thị">
                <button type="button" class="btn-mode" data-mode="art" title="Xem tranh mẫu">Tranh mẫu</button>
                <button type="button" class="btn-mode active" data-mode="3d" title="Xem nhân vật trong game">Mô hình 3D</button>
              </div>
              <div class="pixar-art-stage" id="pixar-art-stage" style="opacity:0">
                <img id="avatar-pixar-img" class="avatar-pixar-img" alt="Nhân vật thiết kế chuẩn" src="/avatars/boy_grade1_pose.png" />
              </div>
              <button type="button" class="preview-zoom" aria-pressed="false">Cận cảnh</button>
            </div>

            <!-- Turnaround Preset Angles from Character Design Sheets -->
            <div class="avatar-turn-presets" role="group" aria-label="Góc nhìn nhân vật">
              <button type="button" class="btn-angle active" data-preset="pose" data-angle="0.35" title="Góc tạo dáng 3/4">Tạo dáng ✨</button>
              <button type="button" class="btn-angle" data-preset="front" data-angle="0" title="Chính diện">Chính diện 👤</button>
              <button type="button" class="btn-angle" data-preset="side" data-angle="1.57" title="Góc nghiêng">Nghiêng 📐</button>
              <button type="button" class="btn-angle" data-preset="back" data-angle="3.14" title="Phía sau">Phía sau 🎒</button>
              <button type="button" class="btn-angle btn-turn" data-turn="-1" title="Xoay trái">↶ Xoay</button>
              <button type="button" class="btn-angle btn-turn" data-turn="1" title="Xoay phải">Xoay ↷</button>
            </div>
          </div>

          <!-- Controls Column -->
          <div class="avatar-controls">
            <!-- Grade Selection (Lớp 1 -> Lớp 5) -->
            <div class="control-group">
              <div class="control-label">
                <span>Khối lớp</span>
                <span class="control-sub" id="grade-sub-desc">Lớp 1 · Nhỏ nhắn, đáng yêu</span>
              </div>
              <div class="grade-selector-tabs" id="grade-tabs">
                ${[1, 2, 3, 4, 5].map(g => `
                  <button type="button" class="btn-grade ${g === 1 ? 'selected' : ''}" data-grade="${g}">
                    <span class="g-num">Lớp ${g}</span>
                  </button>
                `).join('')}
              </div>
              <select name="grade" class="hidden-select" aria-label="Khối lớp">
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
                <option value="4">4</option>
                <option value="5">5</option>
              </select>
            </div>

            <!-- Gender Cards (Nam / Nữ) -->
            <div class="control-group">
              <div class="control-label"><span>Giới tính & Đồng phục mẫu</span></div>
              <div class="gender-selector">
                <button type="button" class="btn-gender selected" data-style="boy">
                  <span class="gender-icon">👦</span>
                  <span class="gender-info">
                    <strong>Học sinh Nam</strong>
                    <small>Sơ mi · Soóc xanh · Giày xanh</small>
                  </span>
                </button>
                <button type="button" class="btn-gender" data-style="girl">
                  <span class="gender-icon">👧</span>
                  <span class="gender-info">
                    <strong>Học sinh Nữ</strong>
                    <small>Cổ sen viền · Váy xếp ly · Giày hồng</small>
                  </span>
                </button>
              </div>
              <select name="style" class="hidden-select" aria-label="Kiểu nhân vật">
                <option value="boy">Nam</option>
                <option value="girl">Nữ</option>
              </select>
            </div>

            <!-- Hairstyle & Skin Tone Grid -->
            <div class="control-grid-2">
              <div class="control-group">
                <label for="hair-select">Kiểu tóc</label>
                <select name="hair" id="hair-select" class="form-select">
                  <option value="short">Tóc ngắn cá tính</option>
                  <option value="side-part">Tóc rẽ ngôi gọn gàng</option>
                  <option value="ponytail">Tóc đuôi ngựa · Nơ lớp</option>
                  <option value="pigtails">Tóc hai bên · Nơ hồng</option>
                  <option value="bob">Tóc ngang vai</option>
                  <option value="braids">Tóc tết hai bên</option>
                </select>
              </div>

              <div class="control-group">
                <label for="skin-select">Tông da</label>
                <select name="skin" id="skin-select" class="form-select">
                  <option value="warm">Tự nhiên (Ấm áp)</option>
                  <option value="light">Trắng sáng</option>
                  <option value="tan">Răm nắng (Nâu nhẹ)</option>
                  <option value="deep">Nâu đậm</option>
                </select>
              </div>
            </div>

            <!-- Outfit & Backpack -->
            <div class="control-grid-2">
              <div class="control-group">
                <label for="outfit-select">Trang phục</label>
                <select name="outfit" id="outfit-select" class="form-select">
                  <option value="pants">Áo trắng · Quần soóc navy</option>
                  <option value="skirt">Áo trắng · Chân váy xếp ly</option>
                </select>
              </div>

              <div class="control-group">
                <label>Màu cặp sách</label>
                <div class="backpack-picker">
                  <div class="color-chips" id="color-chips">
                    <button type="button" class="chip" data-color="#2d5696" style="background:#2d5696" title="Xanh học sinh"></button>
                    <button type="button" class="chip" data-color="#ea658f" style="background:#ea658f" title="Hồng phấn"></button>
                    <button type="button" class="chip" data-color="#ed9b57" style="background:#ed9b57" title="Cam tươi"></button>
                    <button type="button" class="chip" data-color="#2ba682" style="background:#2ba682" title="Xanh mint"></button>
                    <button type="button" class="chip" data-color="#9333ea" style="background:#9333ea" title="Tím"></button>
                  </div>
                  <input name="color" type="color" class="form-color" title="Tự chọn màu khác" value="#2d5696">
                </div>
              </div>
            </div>

            <!-- Red Scarf Toggle -->
            <div class="control-group scarf-row">
              <label class="avatar-check-card">
                <input name="scarf" type="checkbox" checked>
                <span class="scarf-badge">🎗️ Khăn quàng đỏ</span>
                <span class="scarf-desc">Đeo khăn quàng đỏ Đội TNTP Hồ Chí Minh</span>
              </label>
            </div>
          </div>
        </div>

        <p class="avatar-error" role="alert"></p>

        <div class="avatar-actions">
          <button type="button" class="btn-cancel" data-cancel>Quay lại</button>
          <button type="submit" class="btn-submit">Áp dụng nhân vật này ✓</button>
        </div>
      </form>
    `;

    document.body.appendChild(d);
    this.form = d.querySelector('form');

    // Setup interactive handlers
    this.setupInteractivity();
  }

  setupInteractivity() {
    const d = this.dialog;
    const f = this.form;

    // Grade Tabs Click
    d.querySelectorAll('.btn-grade').forEach(btn => {
      btn.onclick = () => {
        const grade = Number(btn.dataset.grade);
        f.elements.grade.value = grade;
        this.updateGradeUI(grade);
        if (f.elements.style.value === 'girl') {
          f.elements.hair.value = grade === 1 ? 'pigtails' : 'ponytail';
        }
        this.update();
      };
    });

    // Gender Buttons Click
    d.querySelectorAll('.btn-gender').forEach(btn => {
      btn.onclick = () => {
        const style = btn.dataset.style;
        f.elements.style.value = style;
        d.querySelectorAll('.btn-gender').forEach(b => b.classList.toggle('selected', b === btn));
        
        const grade = Number(f.elements.grade.value || 1);
        const v = normalizeAvatar({style, grade});
        f.elements.hair.value = v.hair;
        f.elements.outfit.value = v.outfit;
        
        // Auto pick default backpack color matching design sheet
        const defaultColor = defaultBackpackColors[style] || '#2d5696';
        f.elements.color.value = defaultColor;
        this.updateSelectedColorChip(defaultColor);

        this.update();
      };
    });

    // Color chips click
    d.querySelectorAll('.chip').forEach(chip => {
      chip.onclick = () => {
        const c = chip.dataset.color;
        f.elements.color.value = c;
        this.updateSelectedColorChip(c);
        this.update();
      };
    });

    f.elements.color.oninput = () => {
      this.updateSelectedColorChip(f.elements.color.value);
      this.update();
    };

    const zoom = d.querySelector('.preview-zoom');
    zoom.onclick = () => {
      this.closeUp = !this.closeUp;
      zoom.setAttribute('aria-pressed', String(this.closeUp));
      zoom.textContent = this.closeUp ? 'Toàn thân' : 'Cận cảnh';
      this.frameModel();
      this.draw();
    };
    d.querySelectorAll('.btn-mode').forEach(btn => {
      btn.onclick = () => {
        this.viewMode = btn.dataset.mode;
        zoom.hidden = this.viewMode !== '3d';
        if (!zoom.hidden) this.draw();
        d.querySelectorAll('.btn-mode').forEach(b => b.classList.toggle('active', b === btn));
        const stage = d.querySelector('#pixar-art-stage');
        if (stage) {
          stage.style.opacity = this.viewMode === 'art' ? '1' : '0';
          stage.style.pointerEvents = 'none';
        }
      };
    });

    // Preset Angle Buttons
    d.querySelectorAll('.btn-angle[data-angle]').forEach(btn => {
      btn.onclick = () => {
        d.querySelectorAll('.btn-angle').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        if (btn.dataset.preset) {
          this.currentPreset = btn.dataset.preset;
          this.updateArtwork();
        }
        if (this.model) {
          this.targetRotY = Number(btn.dataset.angle);
          if (this.motionPreference.matches) {
            this.model.rotation.y = this.targetRotY;
          }
          this.draw();
        }
      };
    });

    // Step Turn Buttons
    d.querySelectorAll('[data-turn]').forEach(btn => {
      btn.onclick = () => {
        const dir = Number(btn.dataset.turn) > 0 ? 1 : -1;
        const cycle = ['front', 'side', 'back', 'pose'];
        const curIdx = Math.max(0, cycle.indexOf(this.currentPreset || 'pose'));
        const nextIdx = (curIdx + dir + cycle.length) % cycle.length;
        this.currentPreset = cycle[nextIdx];

        d.querySelectorAll('.btn-angle').forEach(b => {
          b.classList.toggle('active', b.dataset.preset === this.currentPreset);
        });

        this.updateArtwork();
        if (this.model) {
          this.targetRotY = (this.targetRotY ?? this.model.rotation.y) + Number(btn.dataset.turn) * Math.PI / 4;
          if (this.motionPreference.matches) {
            this.model.rotation.y = this.targetRotY;
          }
          this.draw();
        }
      };
    });

    // Standard change listener for selects & inputs
    f.onchange = e => {
      const grade = Number(f.elements.grade?.value || 1);
      if (e.target.name === 'style') {
        const v = normalizeAvatar({style: e.target.value, grade});
        for (const k of ['hair', 'outfit']) f.elements[k].value = v[k];
        d.querySelectorAll('.btn-gender').forEach(b => b.classList.toggle('selected', b.dataset.style === e.target.value));
      } else if (e.target.name === 'grade') {
        this.updateGradeUI(grade);
        if (f.elements.style.value === 'girl') {
          f.elements.hair.value = grade === 1 ? 'pigtails' : 'ponytail';
        }
      }
      this.update();
    };

    // Close on cancel
    d.querySelector('[data-cancel]').onclick = () => d.close();

    // Submit handler
    f.onsubmit = async e => {
      e.preventDefault();
      const b = f.querySelector('[type=submit]');
      b.disabled = true;
      d.querySelector('.avatar-error').textContent = '';
      try {
        await this.save(this.value(), f.elements.color.value);
        d.close();
      } catch (error) {
        d.querySelector('.avatar-error').textContent = error.message;
      } finally {
        b.disabled = false;
      }
    };

    // Drag to rotate on 3D Preview
    this.setupDragToRotate();
  }

  setupDragToRotate() {
    const preview = this.dialog.querySelector('.avatar-preview');
    let isDragging = false, startX = 0, startRot = 0, accumulatedDx = 0;

    const onPointerDown = e => {
      if (e.target.closest('button')) return;
      isDragging = true;
      startX = e.clientX || (e.touches && e.touches[0].clientX) || 0;
      startRot = this.model ? this.model.rotation.y : 0;
      accumulatedDx = 0;
      preview.classList.add('dragging');
    };

    const onPointerMove = e => {
      if (!isDragging) return;
      const currentX = e.clientX || (e.touches && e.touches[0].clientX) || 0;
      const dx = currentX - startX;
      accumulatedDx += dx;
      startX = currentX;

      if (this.model) {
        this.model.rotation.y += dx * 0.015;
        this.targetRotY = this.model.rotation.y;
        this.draw();
      }

      // Flip preset angle in art mode upon reaching swipe threshold
      if (this.viewMode === 'art' && Math.abs(accumulatedDx) > 45) {
        const dir = accumulatedDx > 0 ? 1 : -1;
        accumulatedDx = 0;
        const cycle = ['front', 'side', 'back', 'pose'];
        const curIdx = Math.max(0, cycle.indexOf(this.currentPreset || 'pose'));
        const nextIdx = (curIdx + dir + cycle.length) % cycle.length;
        this.currentPreset = cycle[nextIdx];
        this.dialog.querySelectorAll('.btn-angle').forEach(b => {
          b.classList.toggle('active', b.dataset.preset === this.currentPreset);
        });
        this.updateArtwork();
      }
    };

    const onPointerUp = () => {
      isDragging = false;
      preview.classList.remove('dragging');
    };

    preview.addEventListener('mousedown', onPointerDown);
    window.addEventListener('mousemove', onPointerMove);
    window.addEventListener('mouseup', onPointerUp);

    preview.addEventListener('touchstart', onPointerDown, {passive: true});
    window.addEventListener('touchmove', onPointerMove, {passive: true});
    window.addEventListener('touchend', onPointerUp);
  }

  updateGradeUI(grade) {
    const d = this.dialog;
    d.querySelectorAll('.btn-grade').forEach(b => b.classList.toggle('selected', Number(b.dataset.grade) === grade));
    const info = gradeDescriptions[grade] || gradeDescriptions[1];
    const banner = d.querySelector('#avatar-grade-banner');
    if (banner) banner.textContent = info.title;
    const badge = d.querySelector('#preview-grade-badge');
    if (badge) badge.textContent = `Lớp ${grade}`;
    const subDesc = d.querySelector('#grade-sub-desc');
    if (subDesc) subDesc.textContent = info.desc;
    this.updateArtwork();
  }

  updateArtwork() {
    const f = this.form?.elements;
    if (!f) return;
    const style = f.style?.value || 'boy';
    const grade = Number(f.grade?.value || 1);
    const preset = this.currentPreset || 'pose';
    const img = this.dialog.querySelector('#avatar-pixar-img');
    if (img) {
      const nextSrc = `/avatars/${style}_grade${grade}_${preset}.png`;
      if (!img.src.endsWith(nextSrc)) {
        img.src = nextSrc;
      }
    }
  }

  updateSelectedColorChip(color) {
    this.dialog.querySelectorAll('.chip').forEach(c => {
      c.classList.toggle('selected', c.dataset.color.toLowerCase() === color.toLowerCase());
    });
  }

  value() {
    const f = this.form.elements;
    return normalizeAvatar({
      style: f.style.value,
      grade: Number(f.grade?.value || 1),
      hair: f.hair.value,
      skin: f.skin.value,
      outfit: f.outfit.value,
      scarf: f.scarf.checked
    });
  }

  open(value, color, save) {
    this.save = save;
    this.onOpen();
    const v = normalizeAvatar(value);
    const f = this.form.elements;

    for (const k of ['style', 'hair', 'skin', 'outfit']) f[k].value = v[k];
    const grade = Number(v.grade || 1);
    if (f.grade) f.grade.value = String(grade);
    f.scarf.checked = v.scarf;

    const initialColor = color || defaultBackpackColors[v.style] || '#2d5696';
    f.color.value = initialColor;

    this.updateGradeUI(grade);
    this.updateSelectedColorChip(initialColor);
    this.dialog.querySelectorAll('.btn-gender').forEach(b => b.classList.toggle('selected', b.dataset.style === v.style));

    this.dialog.querySelector('.avatar-error').textContent = '';
    this.dialog.showModal();

    if (!this.renderer) {
      this.renderer = new THREE.WebGLRenderer({antialias: true, alpha: true});
      this.renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
      this.renderer.setSize(320, 390);
      this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
      this.renderer.toneMappingExposure = .96;
      this.renderer.outputColorSpace = THREE.SRGBColorSpace;
      this.dialog.querySelector('.avatar-preview').appendChild(this.renderer.domElement);

      this.scene = new THREE.Scene();
      const studioEnvironment = new RoomEnvironment(), pmrem = new THREE.PMREMGenerator(this.renderer);
      this.scene.environment = pmrem.fromScene(studioEnvironment, .04).texture;
      this.scene.environmentIntensity = .37;
      studioEnvironment.dispose();
      pmrem.dispose();

      // Pro 3-point soft-box rig + pastel peach rim light (pro-3d-animator §1)
      this.scene.add(new THREE.HemisphereLight('#fff4e6', '#d8c8be', 0.95));
      const sun = new THREE.DirectionalLight('#fff6eb', 2.25);
      sun.position.set(2.8, 4.8, 3.8);
      this.scene.add(sun);

      const fill = new THREE.DirectionalLight('#d4e7ff', 0.85);
      fill.position.set(-3.2, 2.8, 1.8);
      this.scene.add(fill);

      const rim = new THREE.DirectionalLight('#ffd6e2', 1.15);
      rim.position.set(-1.6, 3.4, -3.5);
      this.scene.add(rim);

      this.camera = new THREE.PerspectiveCamera(30, 280 / 340, .1, 20);
      this.camera.position.set(0, 0.94, 2.95);
      this.camera.lookAt(0, 0.90, 0);

      this.model = this.createPerson();
      this.scene.add(this.model);
    }

    this.currentPreset = 'pose';
    this.closeUp = false;
    const zoom = this.dialog.querySelector('.preview-zoom');
    zoom.textContent = 'Cận cảnh';
    zoom.setAttribute('aria-pressed', 'false');
    this.dialog.querySelector('[data-mode="3d"]').click();
    this.dialog.querySelectorAll('.btn-angle').forEach(b => b.classList.toggle('active', b.dataset.preset === 'pose'));
    this.model.rotation.y = 0.35; // Default 3/4 pleasing angle
    this.targetRotY = 0.35;
    this.update();

    if (!this.frame) {
      let lastTime = performance.now();
      const animate = now => {
        this.frame = null;
        if (!this.dialog.open) return;
        const delta = Math.min((now - lastTime) * 0.001, 0.05);
        lastTime = now;
        if (this.model && this.targetRotY !== undefined && !this.motionPreference.matches) {
          this.model.rotation.y = dampAngle(this.model.rotation.y, this.targetRotY, 10, delta);
        }
        if (this.viewMode !== '3d' || this.motionPreference.matches) {
          this.frame = requestAnimationFrame(animate);
          return;
        }
        if (this.model?.userData?.glbMixer) {
          this.model.userData.glbMixer.update(delta);
        }
        if (this.model) {
          animateHumanDetails(this.model, now * .001, this.motionPreference.matches);
        }
        this.draw();
        this.frame = requestAnimationFrame(animate);
      };
      this.frame = requestAnimationFrame(animate);
    }
  }

  frameModel() {
    const val = this.value();
    const height = [0, 1.44, 1.49, 1.56, 1.63, 1.68][val.grade || 1];
    const canvas = this.renderer.domElement;
    this.camera.aspect = canvas.clientWidth / Math.max(1, canvas.clientHeight);
    const focus = height * (this.closeUp ? .785 : .52);
    this.camera.position.set(0, focus, height * (this.closeUp ? 1.19 : 2.46));
    this.camera.lookAt(0, focus, 0);
    this.camera.updateProjectionMatrix();
  }

  update() {
    if (!this.model) return;
    this.frameModel();
    const val = this.value();
    applyStudentAppearance(this.model, val, this.form.elements.color.value).then(() => this.draw());
    this.draw();
  }

  draw() {
    if (this.dialog.open && this.renderer && this.scene && this.camera) {
      this.renderer.render(this.scene, this.camera);
    }
  }
}
