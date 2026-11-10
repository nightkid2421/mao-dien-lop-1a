import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {animateHumanDetails} from './avatar-anatomy.js';
import * as THREE from 'three';
import {normalizeAvatar,skinColors} from './avatar-config.js';
import {applyStudentAppearance} from './avatar-details.js';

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

    const d = this.dialog = document.createElement('dialog');
    d.id = 'avatar-editor';
    d.innerHTML = `
      <form method="dialog" class="avatar-form">
        <header class="avatar-header">
          <div class="avatar-header-text">
            <h2>Thiết kế nhân vật học sinh</h2>
            <p>Đồng phục chuẩn trường Tiểu học Mão Điền theo từng khối lớp</p>
          </div>
          <div class="grade-banner" id="avatar-grade-banner">GRADE 1 / LỚP 1</div>
        </header>

        <div class="avatar-studio">
          <!-- 3D Preview Column -->
          <div class="avatar-preview-col">
            <div class="avatar-preview" aria-label="Xem trước nhân vật 3D" title="Kéo chuột hoặc vuốt để xoay 360°">
              <div class="preview-badge" id="preview-grade-badge">Lớp 1</div>
              <div class="drag-hint">⟲ Kéo để xoay 360° ⟳</div>
            </div>

            <!-- Turnaround Preset Angles from Character Design Sheets -->
            <div class="avatar-turn-presets" role="group" aria-label="Góc nhìn nhân vật">
              <button type="button" class="btn-angle active" data-angle="0.35" title="Góc tạo dáng 3/4">Tạo dáng ✨</button>
              <button type="button" class="btn-angle" data-angle="0" title="Chính diện">Chính diện 👤</button>
              <button type="button" class="btn-angle" data-angle="1.57" title="Góc nghiêng">Nghiêng 📐</button>
              <button type="button" class="btn-angle" data-angle="3.14" title="Phía sau">Phía sau 🎒</button>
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

        <footer class="avatar-actions">
          <button type="button" class="btn-cancel" data-cancel>Quay lại</button>
          <button type="submit" class="btn-submit">Áp dụng nhân vật này ✓</button>
        </footer>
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

    // Preset Angle Buttons
    d.querySelectorAll('.btn-angle[data-angle]').forEach(btn => {
      btn.onclick = () => {
        d.querySelectorAll('.btn-angle').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        if (this.model) {
          this.model.rotation.y = Number(btn.dataset.angle);
          this.draw();
        }
      };
    });

    // Step Turn Buttons
    d.querySelectorAll('[data-turn]').forEach(btn => {
      btn.onclick = () => {
        d.querySelectorAll('.btn-angle').forEach(b => b.classList.remove('active'));
        if (this.model) {
          this.model.rotation.y += Number(btn.dataset.turn) * Math.PI / 4;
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
    let isDragging = false, startX = 0, startRot = 0;

    const onPointerDown = e => {
      isDragging = true;
      startX = e.clientX || (e.touches && e.touches[0].clientX) || 0;
      startRot = this.model ? this.model.rotation.y : 0;
      preview.classList.add('dragging');
      this.dialog.querySelectorAll('.btn-angle').forEach(b => b.classList.remove('active'));
    };

    const onPointerMove = e => {
      if (!isDragging || !this.model) return;
      const currentX = e.clientX || (e.touches && e.touches[0].clientX) || 0;
      const dx = currentX - startX;
      this.model.rotation.y = startRot + dx * 0.015;
      this.draw();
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
      this.renderer.setSize(280, 350);
      this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
      this.renderer.toneMappingExposure = 1.05;
      this.dialog.querySelector('.avatar-preview').appendChild(this.renderer.domElement);

      this.scene = new THREE.Scene();
      const studioEnvironment = new RoomEnvironment(), pmrem = new THREE.PMREMGenerator(this.renderer);
      this.scene.environment = pmrem.fromScene(studioEnvironment, .04).texture;
      this.scene.environmentIntensity = .35;
      studioEnvironment.dispose();
      pmrem.dispose();

      this.scene.add(new THREE.HemisphereLight('#edf5ff', '#8d816b', 1.3));
      const sun = new THREE.DirectionalLight('#fff4e8', 2.3);
      sun.position.set(3, 5, 4);
      this.scene.add(sun);

      const fill = new THREE.DirectionalLight('#dce9f5', 0.9);
      fill.position.set(-3, 3, -2);
      this.scene.add(fill);

      this.camera = new THREE.PerspectiveCamera(30, 280 / 350, .1, 20);
      this.camera.position.set(0, 0.96, 3.55);
      this.camera.lookAt(0, 0.86, 0);

      this.model = this.createPerson();
      this.scene.add(this.model);
    }

    this.model.rotation.y = 0.35; // Default 3/4 pleasing angle
    this.dialog.querySelectorAll('.btn-angle').forEach(b => b.classList.toggle('active', b.dataset.angle === '0.35'));
    this.update();

    if (!this.frame) {
      const animate = now => {
        this.frame = null;
        if (!this.dialog.open) return;
        animateHumanDetails(this.model, now * .001, this.motionPreference.matches);
        this.draw();
        this.frame = requestAnimationFrame(animate);
      };
      this.frame = requestAnimationFrame(animate);
    }
  }

  update() {
    if (!this.model) return;
    applyStudentAppearance(this.model, this.value(), this.form.elements.color.value);
    this.draw();
  }

  draw() {
    if (this.renderer && this.scene && this.camera) {
      this.renderer.render(this.scene, this.camera);
    }
  }
}
