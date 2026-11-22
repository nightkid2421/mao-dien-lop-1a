import { animateHumanDetails } from './avatar-anatomy.js';
import { CloudSession, answerRequestId } from './cloud.js';
import * as THREE from 'three';
import './style.css';
import './math-learning.css';
import { DrawingPad, renderDrawing } from './drawing-pad.js';
import { LessonAudio } from './lesson-audio.js';
import { renderMathVisual } from './math-visuals.js';
import { course, lessonInfo, subjectsForGrade, subjectForGrade, availableGrades, createCourseProgress, migrateCourseProgress, upgradeStudyState, selectGrade } from './curriculum/index.js';
import './curriculum.css';
import { restoreWorldState } from './player-state.js';
import { schoolAt, schoolCenter, moveWithinCampus, campusTransfer, campusWalkPath } from './campus-navigation.js';
import { subjects, buildLesson, answersMatch } from './subjects.js';
import { progressKey, readPlayers, rankPlayers } from './leaderboard.js';
import { createSkyDome, animateSky, createCountrysideHorizon, createClouds, createSunbeams, createGroundDecor, createParticles, createButterflies, createPetals, createPigeons, animateEnv } from './environment.js';
import { SchoolDrum } from './school-drum.js';
import { EmoteManager } from './emotes.js';
import { buildSchoolCampus, animateFlag, updateSchoolClocks } from './campus.js';
import { updateFoliageWind } from './tree-foliage.js';
import { buildClassroom, buildStudentSeats } from './classroom.js';
import { MultiplayerManager } from './multiplayer.js';
import { PlaygroundController } from './playground-controller.js';
import { rideCenters } from './playground-state.js';
import { StudentChat } from './chat.js';
import { SpeechBubbles } from './speech-bubbles.js';
import { YardMusic } from './yard-music.js';
import './school-heading.css';
import { classroomView, studyBoardView } from './classroom-view.js';
import { detailedBox, sharedCylinder, schoolMaterial } from './graphics-assets.js';
import { normalizeAvatar } from './avatar-config.js';
import { AvatarEditor } from './avatar-editor.js';
import './avatar-editor.css';
import { refineAvatar, applyStudentAppearance } from './avatar-details.js';
import { updateAvatarGLBAnimation } from './avatar-model-loader.js';
import { configureSchoolRendering, applyAtmosphereMood, ATMOSPHERE_MOODS, MOOD_ORDER } from './graphics-renderer.js';
import { gameViewport, screenPoint } from './game-viewport.js';
import './study-layout.css';
import { updateStudyAd } from './study-ads.js';

const $ = id => document.getElementById(id);
const teacherTitle = () => activeSchool === 'secondary' ? 'thầy' : 'cô';
const teacherCall = () => activeSchool === 'secondary' ? 'Thầy Thái' : 'Cô';
const avatarMotionPreference = matchMedia('(prefers-reduced-motion: reduce)');
let viewport = gameViewport();
const cloud = new CloudSession(); let cloudBusy = false, cloudPlayers = null, pendingAnswer = null;
const scene = new THREE.Scene(); scene.background = new THREE.Color('#9fd0ee'); scene.fog = new THREE.Fog('#bde0f3', 56, 148);
const camera = new THREE.PerspectiveCamera(38, viewport.width / viewport.height, .1, 185);
const renderer = new THREE.WebGLRenderer({ antialias: true }); renderer.setSize(viewport.width, viewport.height); renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); renderer.shadowMap.enabled=true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; renderer.outputColorSpace = THREE.SRGBColorSpace; $('world').appendChild(renderer.domElement);
const hemiLight = new THREE.HemisphereLight(0x8fd0ff, 0x826f55, 0.88); scene.add(hemiLight);
const sun = new THREE.DirectionalLight(0xfff1cf, 3.15); sun.position.set(-17, 21, 15); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -28, right: 28, top: 30, bottom: -26 }); sun.shadow.bias = -.00018; scene.add(sun);
const fillLight = new THREE.DirectionalLight(0xd9ecff, 0.45); fillLight.position.set(16, 15, -12); scene.add(fillLight);
const skyDome = createSkyDome(sun.position); scene.add(skyDome);
const graphics = configureSchoolRendering(renderer, scene, sun, skyDome, fillLight, hemiLight);
let atmosphereMoodId = 'morning';
const yard = new THREE.Group(), room = new THREE.Group(); scene.add(yard, room); room.visible = false;
createCountrysideHorizon(yard);
const clouds = createClouds(yard);
createSunbeams(yard, [
  [-6, 7.2, -3.5, 4.2, 11.5, 0.12, 0.15, 0.46, 0.08],
  [5, 7.2, -2.0, 4.4, 11.5, 0.12, 0.15, 0.46, 0.08],
  [36, 8.0, -3.0, 4.8, 12.0, 0.12, 0.15, 0.46, 0.08]
]);
const groundDecor = createGroundDecor(yard);
const particles = createParticles(yard);
const butterflies = createButterflies(yard);
const petals = createPetals(yard);
const pigeons = createPigeons(yard);
function box(parent, w, h, d, color, x, y, z) { const m = new THREE.Mesh(detailedBox(w, h, d), schoolMaterial(color)); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; parent.add(m); return m; }
function cylinder(parent, r, h, color, x, y, z, r2 = r) { const m = new THREE.Mesh(sharedCylinder(r, h, r2, 16), schoolMaterial(color)); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; parent.add(m); return m; }
function label(parent, text, x, y, z, w = 4, h = .7, bg = '#fff4d7', fg = '#375d4b') { const c = document.createElement('canvas'); c.width = 1024; c.height = 160; const ctx = c.getContext('2d'); ctx.fillStyle = bg; ctx.fillRect(0, 0, 1024, 160); ctx.fillStyle = fg; ctx.font = 'bold 66px Arial'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 512, 85); const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), side: THREE.DoubleSide, toneMapped: false })); mesh.position.set(x, y, z); parent.add(mesh); return mesh; }
function person(parent, x, z, color = '#3d517a', teacher = false, avatar) {
  const g = new THREE.Group(); parent.add(g); g.position.set(x, 0, z);
  cylinder(g, .27, .7, color, 0, .83, 0, .22); // [0] shirt
  const head = new THREE.Mesh(new THREE.SphereGeometry(.24, 16, 12), new THREE.MeshStandardMaterial({ color: '#f0c69e' })); head.position.y = 1.42; g.add(head); // [1] head
  const hair = new THREE.Mesh(new THREE.SphereGeometry(.247, 16, 12, 0, Math.PI * 2, 0, Math.PI * .52), new THREE.MeshStandardMaterial({ color: '#3a2e2b' })); hair.position.y = 1.46; g.add(hair); // [2] hair
  box(g, .16, .42, .19, '#37474f', -.13, .3, 0); // [3] leg L
  box(g, .16, .42, .19, '#37474f', .13, .3, 0); // [4] leg R
  box(g, .18, .13, .3, '#faf3dc', -.13, .09, .07); // [5] shoe L
  box(g, .18, .13, .3, '#faf3dc', .13, .09, .07); // [6] shoe R
  box(g, .13, .5, .15, color, -.31, .86, 0); // [7] arm L
  box(g, .13, .5, .15, color, .31, .86, 0); // [8] arm R
  if (teacher) {
    g.scale.setScalar(1.17);
    cylinder(g, .34, .65, color, 0, .54, 0, .22);
    box(g, .34, .1, .26, '#ffffff', 0, 1.16, 0);
  } else {
    box(g, .22, .12, .22, '#e63946', 0, 1.16, .06); // Red pioneer scarf
    box(g, .34, .36, .16, '#2a6f97', 0, .82, -.18); // Backpack
    box(g, .24, .18, .05, '#ffb703', 0, .78, -.27);
  }
  refineAvatar(g, teacher, avatar); if (!teacher) applyStudentAppearance(g, avatar, color);
  return g;
}

const { campusGroup, secondaryCampus, flagMesh, secondaryFlagMesh, playground, clockHands } = buildSchoolCampus(yard);
const teacherOutside = person(yard, 4.5, -5.8, '#e0829c', { gender: 'female' });
const secondaryTeacher = person(yard, 40.5, -5.8, '#688c9b', { gender: 'male' });
label(yard, 'THẦY THÁI', 40.5, 2.25, -5.8, 1.9, .34, '#f6edcf', '#28556b');
const destination = new THREE.Group();
destination.position.set(4.4, .035, -4.8);
const destOuter = new THREE.Mesh(new THREE.RingGeometry(.54, .70, 40), new THREE.MeshBasicMaterial({ color: '#f5b841', side: THREE.DoubleSide, transparent: true, opacity: .9, toneMapped: false }));
destOuter.rotation.x = -Math.PI / 2;
const destInner = new THREE.Mesh(new THREE.RingGeometry(.30, .42, 40), new THREE.MeshBasicMaterial({ color: '#fff3a8', side: THREE.DoubleSide, transparent: true, opacity: .65, toneMapped: false }));
destInner.rotation.x = -Math.PI / 2;
destination.add(destOuter, destInner);
yard.add(destination);
const destPin = new THREE.Mesh(new THREE.OctahedronGeometry(.24, 0), new THREE.MeshStandardMaterial({ color: '#fbbf24', emissive: '#f59e0b', emissiveIntensity: .65, roughness: .22, metalness: .35 }));
destPin.scale.set(0.85, 1.35, 0.85);
destPin.position.set(4.4, 1.45, -4.8); yard.add(destPin);

const player = person(scene, 0, 11); let profile = null, color = '#3d517a', mode = 'yard', seated = false, seatNumber = null, target = null; const keys = {};
let walkTime = 0;
let activeSchool = 'primary', walkQueue = [];
function walkCampusTo(point) {
  walkQueue = campusWalkPath(player.position, point, activeSchool).map(p => new THREE.Vector3(p.x, 0, p.z));
  target = walkQueue.shift() ?? null;
}
function clearWalk() { walkQueue = []; target = null; }
let playgroundController = null;
let studentChat = null;

const schoolDrum = new SchoolDrum();
function strikeDrum() {
  const barrel = campusGroup?.userData?.drumBarrel;
  const startY = barrel?.position.y ?? 0.82;
  schoolDrum.playCadence(3, 0.52, (beat) => {
    toast(`TÙNG! (${beat}/3) — Tiếng trống trường rộn rã!`);
    if (barrel) {
      barrel.position.y = startY + 0.04;
      setTimeout(() => { if (barrel) barrel.position.y = startY; }, 120);
    }
  });
}
const drumButton = document.createElement('button');
drumButton.id = 'drum-button';
drumButton.setAttribute('aria-label', 'Đánh trống trường');
drumButton.title = 'Đánh trống trường';
drumButton.textContent = '🥁';
drumButton.onclick = strikeDrum;
document.querySelector('main')?.appendChild(drumButton) || document.body.appendChild(drumButton);

const atmosphereButton = document.createElement('button');
atmosphereButton.id = 'atmosphere-button';
atmosphereButton.type = 'button';
atmosphereButton.setAttribute('aria-label', 'Đổi ánh sáng sân trường');
atmosphereButton.title = 'Đổi ánh sáng: Sáng / Trưa / Hoàng hôn';
atmosphereButton.textContent = '☀️';
atmosphereButton.onclick = () => {
  const nextIndex = (MOOD_ORDER.indexOf(atmosphereMoodId) + 1) % MOOD_ORDER.length;
  atmosphereMoodId = MOOD_ORDER[nextIndex];
  const mood = applyAtmosphereMood(atmosphereMoodId, {
    renderer, scene, sun, sky: skyDome, fillLight, hemiLight,
    lightCenter: mode === 'yard' ? schoolCenter(activeSchool) : 0
  });
  atmosphereButton.textContent = mood.label.split(' ')[0];
  toast(`Đã đổi ánh sáng: ${mood.label}`);
};
document.querySelector('main')?.appendChild(atmosphereButton) || document.body.appendChild(atmosphereButton);

let activeEmote = null;
const emoteManager = new EmoteManager({
  onEmote: (action) => {
    activeEmote = { type: action.id, until: performance.now() + 2400 };
    if (studentChat && $('login').classList.contains('hidden')) {
      try { studentChat.send(action.text); } catch { }
    }
    toast(action.toast);
  }
});
const seatTargets = [];
const seats = [];
buildClassroom(room, seats, seatTargets, box, label);
buildStudentSeats(room, seats, seatTargets, box, label);
const multiplayer = new MultiplayerManager({
  yard,
  room,
  seats,
  playground,
  createPerson: (parent, x, z, col, avatar) => person(parent, x, z, col, false, avatar),
  updatePerson: applyStudentAppearance,
  tagsContainer: $('multiplayer-tags')
});
multiplayer.start(() => profile && $('login').classList.contains('hidden') ? ({
  mode,
  x: player.position.x,
  y: player.position.y,
  z: player.position.z,
  rot: player.rotation.y,
  seated,
  seatNumber,
  activitySlot: playgroundController?.activitySlot ?? null,
  activityPlaying: playgroundController?.playing ?? false,
  activityLevel: playgroundController?.level ?? 2,
  name: profile?.name || 'Khách nhỏ',
  color: profile?.color || color, avatar: normalizeAvatar(profile?.avatar)
}) : null);
const boardCanvas = document.createElement('canvas'); boardCanvas.width = 2400; boardCanvas.height = 840;
const boardContext = boardCanvas.getContext('2d');
const exercises = [];
const taskSlots = [
  { x: 920, y: 235, w: 1410, h: 155 },
  { x: 920, y: 415, w: 1410, h: 155 },
  { x: 920, y: 595, w: 1410, h: 155 }
];
let score = 0, activeExercise = null, lessonLevel = 1, nextLessonTimer = null, currentSubject = 'math', subjectProgress = {}, exercisePage = 0, currentGrade = 1, primaryGrade = 1, otherGradeProgress = {}, selectedGradeView = 1;
const activeCourse = () => course(currentGrade, currentSubject);
const currentLesson = () => lessonInfo(currentGrade, currentSubject, lessonLevel);
function setTasks(tasks, keepPage = false) { exercises.splice(0, exercises.length, ...tasks.map((task, i) => ({ ...task, id: i + 1, ...taskSlots[i % 3] }))); if (!keepPage) exercisePage = Math.floor(Math.max(0, exercises.findIndex(ex => !ex.solved)) / 3); }
function visibleExercises() { return exercises.slice(exercisePage * 3, exercisePage * 3 + 3); }
setTasks(buildLesson('math', 1));
const lessonNavigation = document.createElement('nav'); lessonNavigation.id = 'lesson-navigation'; lessonNavigation.setAttribute('aria-label', 'Điều khiển bài học'); lessonNavigation.innerHTML = `<div class="lesson-summary"><div id="lesson-focus"></div><div class="course-actions"><button id="math-roadmap-open" type="button">Lộ trình</button><button id="lesson-practice-open" type="button">Thực hành</button></div></div><div class="lesson-pages"><button id="lesson-prev" type="button" aria-label="Trang câu hỏi trước">←</button><span id="lesson-page" aria-live="polite"></span><button id="lesson-next" type="button" aria-label="Trang câu hỏi tiếp">→</button><button id="lesson-advance" type="button">Bài tiếp</button></div>`; document.body.appendChild(lessonNavigation);
function updateLessonNavigation() {
  lessonNavigation.hidden = false; document.body.classList.add('math-learning');
  const lesson = currentLesson(), complete = exercises.every(ex => ex.solved);
  $('lesson-focus').textContent = `Lớp ${currentGrade} · ${lesson.title} · ${lesson.focus}`; $('lesson-practice-open').hidden = !lesson.activity;
  $('lesson-page').textContent = `Câu ${exercisePage * 3 + 1}–${Math.min(exercisePage * 3 + 3, exercises.length)} / ${exercises.length} · Đúng ${exercises.filter(ex => ex.solved).length}/${exercises.length}`;
  $('lesson-prev').disabled = exercisePage === 0; $('lesson-next').disabled = (exercisePage + 1) * 3 >= exercises.length;
  $('lesson-advance').disabled = !complete || lessonLevel >= activeCourse().lessons.length || cloudBusy;
  $('lesson-advance').textContent = complete && lessonLevel === activeCourse().lessons.length ? `Đã hoàn thành ${activeCourse().lessons.length} bài` : 'Bài tiếp';
}
const mathRoadmap = document.createElement('dialog'); mathRoadmap.id = 'math-roadmap'; mathRoadmap.innerHTML = `<div class="eyebrow">KẾT NỐI TRI THỨC VỚI CUỘC SỐNG</div><h2 id="course-roadmap-title">Lộ trình cả năm học</h2><p id="math-roadmap-progress"></p><p>Bài luyện bổ trợ theo chủ đề, mỗi bài 10 câu. Số bài không trùng số bài SGK. Em hoàn thành bài đang học để mở bài tiếp; phần thực hành cần người lớn nhận xét.</p><div id="math-roadmap-list"></div><button id="math-roadmap-close" type="button">Tiếp tục học</button>`; document.body.appendChild(mathRoadmap);
$('math-roadmap-open').onclick = () => {
  Object.keys(keys).forEach(k => keys[k] = false);
  $('course-roadmap-title').textContent = `${activeCourse().title} · ${currentGrade >= 6 ? 'Lộ trình theo chủ đề' : 'Cả năm học'}`; $('math-roadmap-progress').textContent = `Đang học bài ${lessonLevel}/${activeCourse().lessons.length} · ${activeCourse().lessons.length * 10} câu luyện tập`;
  const list = $('math-roadmap-list'); list.replaceChildren();
  const groups = new Map(); for (const lesson of activeCourse().lessons) { const chapter = lesson.chapter || lesson.title; if (!groups.has(chapter)) groups.set(chapter, []); groups.get(chapter).push(lesson); }
  for (const [name, lessons] of groups) {
    const details = document.createElement('details'), summary = document.createElement('summary'), first = lessons[0].level, last = lessons.at(-1).level, containsCurrent = lessons.some(lesson => lesson.level === lessonLevel), completed = lessons.every(lesson => lesson.level < lessonLevel), contiguous = lessons.every((lesson, index) => lesson.level === first + index);
    summary.textContent = `${name} · ${contiguous ? `Bài ${first}–${last}` : `${lessons.length} bài`} ${completed ? '✓' : containsCurrent ? '· Đang học' : lessons.some(lesson => lesson.level < lessonLevel) ? '· Đã học một phần' : '· Chưa mở'}`; details.appendChild(summary); details.open = containsCurrent;
    const items = document.createElement('ol'); items.start = first;
    for (const lesson of lessons) { const item = document.createElement('li'); item.value = lesson.level; item.textContent = `${lesson.title} — ${lesson.focus}`; if (lesson.sourceUrl?.startsWith('https://')) { const source = document.createElement('a'); source.href = lesson.sourceUrl; source.target = '_blank'; source.rel = 'noopener noreferrer'; source.textContent = 'Đối chiếu sách'; source.style.marginLeft = '.5em'; item.appendChild(source); } if (lesson.level === lessonLevel) { item.className = 'current'; item.setAttribute('aria-current', 'step'); } items.appendChild(item); } details.appendChild(items); list.appendChild(details);
  }
  mathRoadmap.showModal();
};
$('math-roadmap-close').onclick = () => mathRoadmap.close();
$('lesson-prev').onclick = () => { if (exercisePage > 0) { exercisePage--; drawBoard(); } };
$('lesson-next').onclick = () => { if ((exercisePage + 1) * 3 < exercises.length) { exercisePage++; drawBoard(); } };
$('lesson-advance').onclick = () => { if (exercises.every(ex => ex.solved)) void advanceLesson(); };
async function advanceLesson() {
  if (!exercises.every(ex => ex.solved) || lessonLevel >= activeCourse().lessons.length) return;
  if (cloud.account) { nextLessonTimer = null; if (cloudBusy) return; cloudBusy = true; updateLessonNavigation(); try { await cloud.flush(); await cloud.mutate('/next-lesson', { grade: currentGrade, curriculumVersion: activeCourse().version }); activeExercise = null; if (answerDialog.open) answerDialog.close(); toast(`Cùng học bài ${lessonLevel} nhé!`); } catch (error) { toast(error.message); } finally { cloudBusy = false; updateLessonNavigation(); } return; }
  nextLessonTimer = null; const progress = subjectProgress[currentSubject]; if (progress.practiceResponse) { progress.practiceHistory ??= {}; progress.practiceHistory[progress.lessonId] = progress.practiceResponse; delete progress.practiceResponse; } lessonLevel++; setTasks(buildLesson(currentSubject, lessonLevel, currentGrade)); activeExercise = null; if (answerDialog.open) answerDialog.close(); drawBoard(); updateScore(); toast(`Giỏi lắm! Cùng học ${subjectForGrade(currentGrade, currentSubject).name}, bài ${lessonLevel}. Tổng điểm: ${score}.`);
}
function updateScore() { scoreBadge.textContent = `★ ${score} điểm · Bài ${lessonLevel}`; saveProgress(); }
function checkLessonComplete() {
  if (!exercises.every(ex => ex.solved)) return;
  $('teacher-feedback').textContent = lessonLevel === activeCourse().lessons.length ? `Tuyệt vời! Em đã hoàn thành phần bài luyện ${activeCourse().title}. Hãy xem lại phần thực hành và xin nhận xét.` : `Tuyệt vời! Em đã làm đúng đủ ${exercises.length} câu. Về bảng và chọn “Bài tiếp” khi sẵn sàng.`; updateLessonNavigation();
}

const boardTexture = new THREE.CanvasTexture(boardCanvas); boardTexture.colorSpace = THREE.SRGBColorSpace; boardTexture.anisotropy = renderer.capabilities.getMaxAnisotropy();
function roundRectPath(ctx, x, y, w, h, r = 16) {
  if (ctx.roundRect) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); return; }
  ctx.beginPath(); ctx.moveTo(x + r, y); ctx.lineTo(x + w - r, y); ctx.quadraticCurveTo(x + w, y, x + w, y + r); ctx.lineTo(x + w, y + h - r); ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h); ctx.lineTo(x + r, y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - r); ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y); ctx.closePath();
}
function drawBoard() {
  boardContext.textAlign = 'left'; boardContext.textBaseline = 'middle';
  // 1. Deep School Blackboard Background with subtle texture
  boardContext.fillStyle = '#173a30'; boardContext.fillRect(0, 0, 2400, 840);
  // Vietnamese Primary School Blackboard Grid (Lưới ô ly mờ)
  boardContext.strokeStyle = 'rgba(255,255,255,0.035)'; boardContext.lineWidth = 1;
  for (let x = 60; x <= 2340; x += 50) { boardContext.beginPath(); boardContext.moveTo(x, 30); boardContext.lineTo(x, 810); boardContext.stroke(); }
  for (let y = 40; y <= 800; y += 50) { boardContext.beginPath(); boardContext.moveTo(40, y); boardContext.lineTo(2360, y); boardContext.stroke(); }
  // Outer frame margin chalk border
  boardContext.strokeStyle = 'rgba(254,240,138,0.22)'; boardContext.lineWidth = 2;
  roundRectPath(boardContext, 24, 24, 2352, 792, 18); boardContext.stroke();

  // 2. Header Section (y = 40 to y = 205)
  // Subject Badge [ 📐 TOÁN 1 ]
  roundRectPath(boardContext, 70, 44, 220, 52, 26);
  boardContext.fillStyle = '#eab308'; boardContext.fill();
  boardContext.fillStyle = '#13382c'; boardContext.font = 'bold 30px Arial'; const shortSubject = { vietnamese: 'NGỮ VĂN', science: 'KHTN', history: 'LS & ĐL', ethics: 'GDCD', experience: 'HĐTN-HN', pe: 'GDTC', technology: 'CÔNG NGHỆ', informatics: 'TIN HỌC', music: 'ÂM NHẠC', art: 'MĨ THUẬT', english: 'TIẾNG ANH', math: 'TOÁN' };
  const badge = currentGrade >= 6 ? `${shortSubject[currentSubject]} ${currentGrade}` : `${subjectForGrade(currentGrade, currentSubject).name.toLocaleUpperCase('vi')} ${currentGrade}`;
  if (currentGrade >= 6) boardContext.font = 'bold 24px Arial'; boardContext.fillText(badge, 92, 70);

  // Lesson & Chapter breadcrumb
  boardContext.fillStyle = '#fef08a'; boardContext.font = 'bold 34px Arial';
  boardContext.fillText(`BÀI ${String(lessonLevel).padStart(2, '0')}  •  ${(currentLesson().chapter || 'LUYỆN TẬP').toLocaleUpperCase('vi')}`, 315, 70);

  // Star / Progress indicator on top-right
  const solvedCount = exercises.filter(ex => ex.solved).length;
  roundRectPath(boardContext, 1870, 44, 460, 52, 26);
  boardContext.fillStyle = 'rgba(255,255,255,0.08)'; boardContext.fill();
  boardContext.strokeStyle = 'rgba(254,240,138,0.3)'; boardContext.lineWidth = 1.5; boardContext.stroke();
  boardContext.fillStyle = '#fef08a'; boardContext.font = 'bold 28px Arial';
  boardContext.fillText(`★ Đã hoàn thành: ${solvedCount}/${exercises.length} câu`, 1910, 70);

  // Lesson Title (Tiêu đề bài học nổi bật)
  boardContext.fillStyle = '#ffffff'; boardContext.font = 'bold 68px Arial';
  boardContext.fillText(currentLesson().title, 70, 145, 2260);

  // Golden divider line
  boardContext.strokeStyle = 'rgba(254,240,138,0.35)'; boardContext.lineWidth = 2.5;
  boardContext.beginPath(); boardContext.moveTo(70, 202); boardContext.lineTo(2330, 202); boardContext.stroke();

  // 3. Left Column: Khung Ghi nhớ & Ví dụ (x: 70, y: 235, w: 820, h: 515)
  roundRectPath(boardContext, 70, 235, 820, 515, 20);
  boardContext.fillStyle = 'rgba(15,44,35,0.72)'; boardContext.fill();
  boardContext.strokeStyle = 'rgba(254,240,138,0.45)'; boardContext.lineWidth = 2.5; boardContext.stroke();

  // Left card header tab
  roundRectPath(boardContext, 70, 235, 820, 68, 20);
  boardContext.fillStyle = 'rgba(254,240,138,0.12)'; boardContext.fill();
  boardContext.fillStyle = '#fef08a'; boardContext.font = 'bold 34px Arial';
  boardContext.fillText('💡 GHI NHỚ & VÍ DỤ', 95, 270);

  // Left card divider
  boardContext.strokeStyle = 'rgba(254,240,138,0.25)'; boardContext.lineWidth = 1.5;
  boardContext.beginPath(); boardContext.moveTo(70, 303); boardContext.lineTo(890, 303); boardContext.stroke();

  // Left card example text
  boardContext.fillStyle = '#fffef0'; boardContext.font = 'bold 40px Arial';
  const exText = currentLesson().example || subjects[currentSubject].example || 'Quan sát kỹ hình vẽ và làm từng bước nhé.';
  const exWords = exText.split(' '), exLines = [''];
  for (const word of exWords) {
    const i = exLines.length - 1;
    if (boardContext.measureText(exLines[i] + ' ' + word).width > 740 && exLines[i]) exLines.push(word);
    else exLines[i] += (exLines[i] ? ' ' : '') + word;
  }
  exLines.forEach((line, i) => boardContext.fillText(line, 95, 355 + i * 54, 740));

  // Friendly encouragement at bottom of left card
  roundRectPath(boardContext, 95, 680, 770, 50, 14);
  boardContext.fillStyle = 'rgba(255,255,255,0.06)'; boardContext.fill();
  boardContext.fillStyle = '#fef08a'; boardContext.font = 'bold 26px Arial';
  boardContext.fillText('👉 Chạm vào từng bài bên phải để làm bài!', 115, 705);

  // 4. Right Column: 3 Exercise Cards
  for (const ex of visibleExercises()) {
    const solved = !!ex.solved;
    // Card Body
    roundRectPath(boardContext, ex.x, ex.y, ex.w, ex.h, 18);
    boardContext.fillStyle = solved ? '#184e36' : '#1f4b3d'; boardContext.fill();
    boardContext.strokeStyle = solved ? '#4ade80' : 'rgba(186,230,201,0.6)'; boardContext.lineWidth = solved ? 3.5 : 2.5; boardContext.stroke();

    // Left Number Badge [ CÂU X ]
    roundRectPath(boardContext, ex.x + 26, ex.y + 38, 170, 78, 16);
    boardContext.fillStyle = solved ? '#22c55e' : '#eab308'; boardContext.fill();
    boardContext.fillStyle = solved ? '#ffffff' : '#13382c'; boardContext.font = 'bold 34px Arial'; boardContext.textAlign = 'center';
    boardContext.fillText(`CÂU ${ex.id}`, ex.x + 111, ex.y + 77);
    boardContext.textAlign = 'left';

    // Center Equation or Question Prompt
    boardContext.fillStyle = solved ? '#bbf7d0' : '#ffffff';
    const isMathNum = currentSubject === 'math' && Number.isInteger(ex.a);
    boardContext.font = isMathNum ? 'bold 74px Arial' : 'bold 42px Arial';
    const text = solved ? (isMathNum ? `${ex.a} ${ex.operation || '+'} ${ex.b} = ${ex.answer}` : ex.answer) : (ex.boardPrompt || ex.prompt);
    const words = text.split(' '), lines = [''];
    for (const word of words) {
      const i = lines.length - 1;
      if (boardContext.measureText(lines[i] + ' ' + word).width > (ex.w - 640) && lines[i]) lines.push(word);
      else lines[i] += (lines[i] ? ' ' : '') + word;
    }
    lines.forEach((line, i) => boardContext.fillText(line, ex.x + 225, ex.y + ex.h / 2 + (i - (lines.length - 1) / 2) * (isMathNum ? 68 : 50), ex.w - 640));

    // Right Action / Status Badge
    roundRectPath(boardContext, ex.x + ex.w - 390, ex.y + 42, 360, 70, 16);
    boardContext.fillStyle = solved ? '#166534' : 'rgba(254,240,138,0.12)'; boardContext.fill();
    boardContext.strokeStyle = solved ? '#4ade80' : 'rgba(254,240,138,0.7)'; boardContext.lineWidth = 2; boardContext.stroke();
    boardContext.fillStyle = solved ? '#86efac' : '#fef08a'; boardContext.font = 'bold 30px Arial'; boardContext.textAlign = 'center';
    boardContext.fillText(solved ? '✓ Đúng rồi! (+1đ)' : 'Chạm để trả lời ✏️', ex.x + ex.w - 210, ex.y + 77);
    boardContext.textAlign = 'left';
  }

  // 5. Footer Bar (y = 795)
  boardContext.fillStyle = '#cbd5e1'; boardContext.font = '30px Arial'; boardContext.textAlign = 'center';
  boardContext.fillText('⭐ Trả lời đúng +1 điểm  •  Trả lời sai −1 điểm  •  Mỗi bài chỉ nhận điểm đúng một lần  •  Cố gắng lên nhé!', 1200, 795);
  boardContext.textAlign = 'left';

  boardTexture.needsUpdate = true; updateLessonNavigation();
}
drawBoard();
const lessonBoard = new THREE.Mesh(new THREE.PlaneGeometry(8.2, 2.87), new THREE.MeshBasicMaterial({ map: boardTexture, toneMapped: false })); lessonBoard.position.set(0, 2.55, -7.59); room.add(lessonBoard);
const classroomTeacher = person(room, 4.5, -7, '#e0829c', { gender: 'female' });
const secondaryClassroomTeacher = person(room, 4.5, -7, '#547d91', { gender: 'male' });
label(room, 'THẦY THÁI', 4.5, 2.35, -6.35, 2.1, .36, '#f6edcf', '#28556b');
let lastWorldFingerprint = '';
function snapshotWorld() { return { mode, school: activeSchool, grade: currentGrade, primaryGrade, seated, seatNumber, position: (playgroundController?.active ? playground.exitPoint(playgroundController.activitySlot) : player.position).toArray(), rotation: playgroundController?.active ? playground.slots.get(playgroundController.activitySlot).rotation : player.rotation.y, target: target?.toArray() ?? null, chooseSubject: subjectDialog.open }; }
let savedPlayers = []; try { savedPlayers = readPlayers(localStorage); } catch { }
const rankingButton = document.createElement('button'); rankingButton.id = 'ranking-button'; rankingButton.textContent = '♛ Xếp hạng'; document.querySelector('header').appendChild(rankingButton);
const rankingDialog = document.createElement('dialog'); rankingDialog.id = 'ranking-dialog'; rankingDialog.innerHTML = `<div class="eyebrow">CÙNG NHAU TIẾN BỘ</div><h2>Bảng xếp hạng chung</h2><p class="ranking-note">Các hồ sơ chơi trên thiết bị này · Tổng điểm tích lũy</p><div id="ranking-list"></div><p id="ranking-empty">Chưa có bạn nào tham gia. Hãy nhập tên để bắt đầu nhé!</p><p class="ranking-note">Cùng điểm, cùng hạng. Các bạn từ máy khác chưa được đồng bộ.<br>Dùng tên riêng để phân biệt các hồ sơ.</p><button id="close-ranking">Tiếp tục khám phá</button>`; document.body.appendChild(rankingDialog);
function renderRanking() { const list = $('ranking-list'); list.replaceChildren(); const players = rankPlayers(cloudPlayers ?? savedPlayers); $('ranking-empty').hidden = players.length > 0; for (const p of players) { const row = document.createElement('div'); row.className = 'ranking-row'; const current = cloud.account ? p.id === cloud.account.id : profile && progressKey(profile.name) === progressKey(p.name); row.classList.toggle('is-me', !!current); const rank = document.createElement('span'); rank.className = 'ranking-rank'; rank.textContent = p.rank <= 3 ? ['🥇', '🥈', '🥉'][p.rank - 1] : String(p.rank); const name = document.createElement('div'); const title = document.createElement('b'); title.textContent = p.name + (current ? ' (em)' : ''); const level = document.createElement('small'); level.textContent = `Lớp ${p.grade || 1} · Đang học bài ${p.level} · ${subjectForGrade(p.grade || 1, p.subject)?.name || 'Toán'}`; name.append(title, level); const points = document.createElement('strong'); points.textContent = `${p.score} điểm`; row.append(rank, name, points); list.appendChild(row); } }
function saveProgress() { if (!profile) return; if (cloud.account) { const world = snapshotWorld(); lastWorldFingerprint = JSON.stringify(world); cloud.setWorld(world, profile.color); return; } subjectProgress[currentSubject] = { ...subjectProgress[currentSubject], curriculumVersion: activeCourse().version, lessonId: currentLesson().id, level: lessonLevel, tasks: exercises.map(({ x, y, w, h, id, ...task }) => task) }; const entry = { grade: currentGrade, primaryGrade, otherGrades: otherGradeProgress, name: profile.name, color: profile.color, avatar: profile.avatar, score, level: lessonLevel, subject: currentSubject, subjects: subjectProgress, world: snapshotWorld() }; lastWorldFingerprint = JSON.stringify(entry.world); const key = progressKey(profile.name), index = savedPlayers.findIndex(p => progressKey(p.name) === key); if (index < 0) savedPlayers.push(entry); else savedPlayers[index] = entry; try { localStorage.setItem('mao-dien-players', JSON.stringify(savedPlayers)); } catch { toast('Bộ nhớ trên máy đã đầy. Em cần đăng nhập để lưu trực tuyến.'); } renderRanking(); }
function restoreSubject() {
  const selected = activeCourse(), previous = subjectProgress[currentSubject];
  if (!previous || previous.curriculumVersion !== selected.version) subjectProgress[currentSubject] = migrateCourseProgress(currentGrade, currentSubject, previous);
  const saved = subjectProgress[currentSubject]; lessonLevel = lessonInfo(currentGrade, currentSubject, saved.level).level;
  const defaults = buildLesson(currentSubject, lessonLevel, currentGrade), valid = Array.isArray(saved.tasks) && saved.tasks.length === defaults.length && saved.tasks.every(t => typeof t.prompt === 'string' && typeof t.answer === 'string' && typeof t.hint === 'string' && typeof t.solved === 'boolean');
  setTasks(valid ? saved.tasks : defaults); drawBoard(); updateScore();
}
function loadProgress(name) {
  clearTimeout(nextLessonTimer); nextLessonTimer = null; activeExercise = null;
  const entry = savedPlayers.find(p => progressKey(p.name) === progressKey(name)), state = { score: entry?.score ?? 0, grade: entry?.grade, primaryGrade: entry?.primaryGrade, subject: entry?.subject || 'math', subjects: structuredClone(entry?.subjects || {}), otherGrades: structuredClone(entry?.otherGrades || {}) };
  if (entry && !entry.subjects) state.subjects.math = { level: entry.level, tasks: entry.exercises || [] };
  upgradeStudyState(state); score = state.score; currentGrade = state.grade; primaryGrade = state.primaryGrade; currentSubject = state.subject; subjectProgress = state.subjects; otherGradeProgress = state.otherGrades; restoreSubject(); renderSubjectGrid();
}
rankingButton.onclick = async () => { if (!cloud.account) { const notes = rankingDialog.querySelectorAll('.ranking-note'); notes[0].textContent = 'Các hồ sơ chơi trên thiết bị này · Tổng điểm tích lũy'; notes[1].textContent = 'Đăng nhập tài khoản để tham gia bảng xếp hạng chung.'; } renderRanking(); rankingDialog.showModal(); if (cloud.account) await refreshRanking(); }; $('close-ranking').onclick = () => rankingDialog.close();
window.addEventListener('storage', e => { if (!cloud.account && e.key === 'mao-dien-players') { try { savedPlayers = readPlayers(localStorage); renderRanking(); } catch { } } });
const scoreBadge = document.createElement('div'); scoreBadge.id = 'score-badge'; scoreBadge.textContent = '★ 0 điểm · Bài 1'; document.body.appendChild(scoreBadge);
const answerDialog = document.createElement('dialog'); answerDialog.id = 'answer-dialog'; answerDialog.innerHTML = `<form id="answer-form"><div class="eyebrow">CÙNG CÔ LÀM BÀI</div><h2 id="exercise-title"></h2><div id="reading-material" hidden></div><button id="read-aloud" type="button" hidden>▶ Nghe đọc</button><button id="listen-sample" type="button" hidden>▶ Nghe mẫu âm</button><span id="sample-status" role="status"></span><div id="math-counters"></div><p id="math-activity" class="math-activity" hidden></p><label for="exercise-answer">Đáp án của em</label><input id="exercise-answer" type="text" maxlength="80" required autocomplete="off"><div id="answer-options"></div><p id="teacher-feedback" aria-live="polite">Em hãy tính rồi nhập đáp án nhé!</p><div class="answer-actions"><button type="button" id="close-answer">Về bảng</button><button type="submit" id="submit-answer">Trả lời</button></div><small>Đúng +1 điểm · Sai −1 điểm</small></form>`; document.body.appendChild(answerDialog);
function renderMathCounters(ex) { const container = $('math-counters'); container.replaceChildren(); delete container.dataset.visual; if (currentSubject === 'math' || ex.visual) renderMathVisual(container, ex); }
const lessonAudio = new LessonAudio(playing => { $('listen-sample').textContent = playing ? '■ Dừng mẫu âm' : '▶ Nghe lại mẫu âm'; $('listen-sample').setAttribute('aria-pressed', String(playing)); });
$('listen-sample').onclick = async () => { if (lessonAudio.playing) { lessonAudio.stop(); return; } if (!soundOn) { $('sample-status').textContent = 'Em bật âm thanh để nghe mẫu nhé.'; return; } try { window.speechSynthesis?.cancel(); $('sample-status').textContent = 'Mẫu âm tự biên soạn'; await lessonAudio.play(activeExercise?.tones || []); } catch (error) { $('sample-status').textContent = error.message; } };
document.addEventListener('visibilitychange', () => { if (document.hidden) lessonAudio.stop(); });
function openExercise(ex) { answerDialog.querySelector('.eyebrow').textContent = currentGrade >= 6 ? 'CÙNG THẦY THÁI LÀM BÀI' : 'CÙNG CÔ LÀM BÀI'; answerDialog.dataset.developmental = String(['ethics', 'music', 'art', 'pe', 'experience'].includes(currentSubject)); lessonAudio.stop(); $('listen-sample').hidden = !ex.tones?.length; $('sample-status').textContent = ''; activeExercise = ex; $('exercise-title').textContent = ex.prompt; $('reading-material').textContent = ex.passage || ''; $('reading-material').hidden = !ex.passage; $('read-aloud').hidden = !ex.speak && !ex.passage && !ex.prompt; renderMathCounters(ex); const activity = ex.id === 1 && answerDialog.dataset.developmental !== 'true' ? currentLesson().activity : ''; $('math-activity').textContent = activity || ''; $('math-activity').hidden = !activity; $('exercise-answer').value = ''; $('exercise-answer').inputMode = currentSubject === 'math' && /^\d+$/.test(ex.answer) ? 'numeric' : 'text'; $('exercise-answer').disabled = ex.solved; $('submit-answer').disabled = ex.solved; $('teacher-feedback').textContent = ex.solved ? `${teacherCall()} khen em! Bài này em đã làm đúng và nhận điểm rồi.` : 'Em nhập đáp án hoặc chọn một câu trả lời nhé!'; $('answer-options').replaceChildren(); for (const [idx, option] of (ex.options || []).entries()) { const button = document.createElement('button'); button.type = 'button'; button.dataset.keyNum = String(idx + 1); button.innerHTML = `<span class="opt-num">${idx + 1}.</span> <span>${option}</span>`; button.disabled = ex.solved; button.onclick = () => { $('exercise-answer').value = option; $('answer-form').requestSubmit(); }; $('answer-options').appendChild(button); } answerDialog.showModal(); if (!ex.solved) $('exercise-answer').focus({ preventScroll: true }); answerDialog.scrollTop = 0; }
$('close-answer').onclick = () => { lessonAudio.stop(); answerDialog.close(); }; answerDialog.addEventListener('close', () => { lessonAudio.stop(); window.speechSynthesis?.cancel(); });
answerDialog.addEventListener('keydown', e => { if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || !activeExercise || activeExercise.solved) return; const num = parseInt(e.key, 10); if (num >= 1 && num <= (activeExercise.options?.length || 0)) { e.preventDefault(); const opt = activeExercise.options[num - 1]; $('exercise-answer').value = opt; $('answer-form').requestSubmit(); } });
$('read-aloud').onclick = () => { lessonAudio.stop(); if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) { toast('Thiết bị chưa hỗ trợ giọng đọc. Em có thể đọc cùng người thân.'); return; } window.speechSynthesis.cancel(); const text = activeExercise.passage ? (activeExercise.passage + '. ' + activeExercise.prompt) : (activeExercise.speak || activeExercise.prompt); const voice = new SpeechSynthesisUtterance(text); voice.lang = currentSubject === 'english' ? 'en-US' : 'vi-VN'; voice.rate = .88; window.speechSynthesis.speak(voice); };
$('answer-form').onsubmit = async e => {
  e.preventDefault(); if (cloudBusy) return; const ex = activeExercise; if (!ex || ex.solved) return; const raw = $('exercise-answer').value.trim(); if (!raw) return; lessonAudio.stop(); if (cloud.account) {
    cloudBusy = true; $('submit-answer').disabled = true; try {
      await cloud.flush(); const signature = [currentGrade, currentSubject, lessonLevel, ex.id, raw].join('|'); if (pendingAnswer?.signature !== signature) pendingAnswer = { signature, id: answerRequestId() }; const data = await cloud.mutate('/answer', { subject: currentSubject, level: lessonLevel, grade: currentGrade, curriculumVersion: activeCourse().version, index: ex.id - 1, answer: raw, requestId: pendingAnswer.id }); pendingAnswer = null; const result = data.result;
      if (result.correct) { if (result.delta > 0) celebrateCorrect(); $('teacher-feedback').textContent = result.alreadySolved ? 'Bài này em đã nhận điểm rồi.' : `Giỏi lắm! ${teacherCall()} khen em trả lời đúng: ${ex.answer}. Em được 1 điểm!`; $('exercise-answer').disabled = true; $('answer-options').querySelectorAll('button').forEach(b => b.disabled = true); }
      else { $('teacher-feedback').textContent = `Chưa đúng rồi, em thử lại nhé! ${result.hint} Lần này em bị trừ 1 điểm.`; $('exercise-answer').select(); }
      if (result.correct) { if (result.delta > 0) celebrateCorrect(); const teacherHint = ex.hint ? ` 💡 Ghi nhớ: ${ex.hint}` : ''; $('teacher-feedback').textContent = result.alreadySolved ? 'Bài này em đã nhận điểm rồi.' : `Giỏi lắm! ${teacherCall()} khen em trả lời đúng: ${ex.answer}. Em được 1 điểm!${teacherHint}`; $('exercise-answer').disabled = true; $('answer-options').querySelectorAll('button').forEach(b => b.disabled = true); }
      else { $('teacher-feedback').textContent = `Chưa đúng rồi, em thử lại nhé! 💡 Gợi ý: ${result.hint} Lần này em bị trừ 1 điểm.`; $('exercise-answer').select(); }
      checkLessonComplete(); void refreshRanking();
    } catch (error) { $('teacher-feedback').textContent = error.message; toast(error.message); } finally { cloudBusy = false; $('submit-answer').disabled = !!activeExercise?.solved; updateLessonNavigation(); } return;
  }

  if (answersMatch(ex, raw)) { ex.solved = true; score++; celebrateCorrect(); $('teacher-feedback').textContent = `Giỏi lắm! ${teacherCall()} khen em trả lời đúng: ${ex.answer}. Em được 1 điểm!`; $('exercise-answer').disabled = true; $('submit-answer').disabled = true; $('answer-options').querySelectorAll('button').forEach(b => b.disabled = true); drawBoard(); }
  else { score--; $('teacher-feedback').textContent = `Chưa đúng rồi, em thử lại nhé! ${ex.hint} Lần này em bị trừ 1 điểm.`; $('exercise-answer').select(); }
  if (answersMatch(ex, raw)) { ex.solved = true; score++; celebrateCorrect(); const teacherHint = ex.hint ? ` 💡 Ghi nhớ: ${ex.hint}` : ''; $('teacher-feedback').textContent = `Giỏi lắm! ${teacherCall()} khen em trả lời đúng: ${ex.answer}. Em được 1 điểm!${teacherHint}`; $('exercise-answer').disabled = true; $('submit-answer').disabled = true; $('answer-options').querySelectorAll('button').forEach(b => b.disabled = true); drawBoard(); }
  else { score--; $('teacher-feedback').textContent = `Chưa đúng rồi, em thử lại nhé! 💡 Gợi ý: ${ex.hint} Lần này em bị trừ 1 điểm.`; $('exercise-answer').select(); }
  updateScore(); checkLessonComplete();
};
const subjectDialog = document.createElement('dialog'); subjectDialog.id = 'subject-dialog'; subjectDialog.innerHTML = `<div class="eyebrow">MỖI NGÀY MỘT ĐIỀU MỚI</div><h2>Hôm nay em muốn học gì?</h2><p id="subject-intro"></p><div id="grade-picker" role="group" aria-label="Chọn khối lớp"></div><div id="subject-grid"></div><p id="secondary-scope" hidden>Khối 6–9 có bài luyện tự biên soạn theo chủ đề Kết nối tri thức. Số bài tùy môn; lộ trình hiển thị nội dung đã có. Bài luyện không thay thế toàn bộ hoạt động SGK; nói, viết và thực hành cần người hướng dẫn nhận xét. Chưa gồm giáo dục địa phương.</p><small>Điểm được cộng chung · Tiến độ lưu riêng từng môn</small><button id="close-subject">Tiếp tục môn đang học</button>`; document.body.appendChild(subjectDialog);
const changeSubject = document.createElement('button'); changeSubject.id = 'change-subject'; changeSubject.textContent = '▦ Chọn môn học'; document.body.appendChild(changeSubject);
function showSubjects() { Object.keys(keys).forEach(k => keys[k] = false); const schoolGrade = activeSchool === 'secondary' ? (currentGrade >= 6 ? currentGrade : 6) : (primaryGrade || 1); selectedGradeView = schoolGrade; renderSubjectGrid(); if (!subjectDialog.open) subjectDialog.showModal(); }
function renderSubjectGrid() {
  $('subject-grid').replaceChildren(); $('grade-picker').replaceChildren(); $('secondary-scope').hidden = activeSchool !== 'secondary';
  $('subject-intro').textContent = `Chọn môn học để cùng ${teacherTitle()} khám phá nhé!`;
  const visibleGrades = activeSchool === 'secondary' ? [6, 7, 8, 9] : [1, 2, 3, 4, 5];
  if (!visibleGrades.includes(selectedGradeView)) selectedGradeView = activeSchool === 'secondary' ? 6 : (primaryGrade || 1);
  for (const grade of visibleGrades) {
    const button = document.createElement('button'); button.type = 'button'; button.dataset.grade = grade; const isSecondaryGrade = activeSchool === 'secondary' && grade >= 6; const readyGrade = availableGrades.includes(grade); button.disabled = !readyGrade; button.textContent = isSecondaryGrade && !readyGrade ? `Lớp ${grade} · Đang xây dựng học liệu` : `Lớp ${grade}`; if (isSecondaryGrade && !readyGrade) { button.classList.add('grade-unavailable'); button.title = `Học liệu lớp ${grade} đang được xây dựng.`; button.setAttribute('aria-label', `Lớp ${grade}, đang xây dựng học liệu`); } button.setAttribute('aria-pressed', String(grade === selectedGradeView));
    button.onclick = async () => {
      if (cloudBusy) return;
      selectedGradeView = grade;
      if (grade === currentGrade) { renderSubjectGrid(); return; }
      clearTimeout(nextLessonTimer); nextLessonTimer = null;
      if (cloud.account) { cloudBusy = true; try { await cloud.flush(); await cloud.mutate('/grade', { grade }); } catch (error) { toast(error.message); } finally { cloudBusy = false; updateLessonNavigation(); } return; }
      saveProgress(); const state = { grade: currentGrade, primaryGrade, subject: currentSubject, subjects: subjectProgress, otherGrades: otherGradeProgress }; selectGrade(state, grade); currentGrade = state.grade; primaryGrade = state.primaryGrade; currentSubject = state.subject; subjectProgress = state.subjects; otherGradeProgress = state.otherGrades; restoreSubject(); renderSubjectGrid(); updateUI();
    }; $('grade-picker').appendChild(button);
  }
  for (const [id, subject] of Object.entries(subjectsForGrade(selectedGradeView))) { const button = document.createElement('button'); button.type = 'button'; button.dataset.subject = id; const icon = document.createElement('span'); icon.textContent = subject.icon; const title = document.createElement('b'); title.textContent = subject.name; const detail = document.createElement('small'); detail.textContent = subject.description; button.append(icon, title, detail); button.onclick = async () => { if (cloudBusy) return; clearTimeout(nextLessonTimer); nextLessonTimer = null; if (cloud.account) { cloudBusy = true; button.disabled = true; try { await cloud.flush(); await cloud.mutate('/subject', { subject: id }); subjectDialog.close(); saveProgress(); toast(`Cùng ${teacherTitle()} học ${subject.name} nhé!`); } catch (error) { toast(error.message); } finally { cloudBusy = false; button.disabled = false; updateLessonNavigation(); } return; } saveProgress(); currentSubject = id; restoreSubject(); subjectDialog.close(); toast(`Cùng ${teacherTitle()} học ${subject.name} nhé!`); }; $('subject-grid').appendChild(button); }
}
renderSubjectGrid();
changeSubject.onclick = showSubjects; $('close-subject').onclick = () => subjectDialog.close();
const practiceDialog = document.createElement('dialog'); practiceDialog.id = 'practice-dialog'; practiceDialog.innerHTML = `<h2 id="practice-title"></h2><p id="practice-instructions"></p><ul id="practice-rubric"></ul><p class="practice-note">Phần nói, viết và thực hành cần người quan sát nhận xét. Lưu ghi chép không tự xác nhận đạt và không cộng điểm.</p><div id="drawing-pad" hidden></div><label for="practice-response">Bài viết hoặc ghi chép của em</label><textarea id="practice-response" maxlength="4000" rows="7"></textarea><p id="practice-status" aria-live="polite"></p><details><summary>Bài thực hành đã lưu</summary><div id="practice-history"></div></details><button id="practice-save" type="button">Lưu bài thực hành</button><button id="practice-close" type="button">Về bài học</button>`; document.body.appendChild(practiceDialog);
const drawingPad = new DrawingPad($('drawing-pad'));
practiceDialog.addEventListener('close', () => drawingPad.finish());
$('lesson-practice-open').onclick = async () => {
  Object.keys(keys).forEach(k => keys[k] = false); const lesson = currentLesson(), progress = subjectProgress[currentSubject]; $('practice-title').textContent = `Thực hành · ${lesson.title}`; $('practice-instructions').textContent = lesson.activity || ''; $('practice-rubric').replaceChildren(); for (const criterion of lesson.rubric || ['Nêu được cách làm', 'Thực hiện đúng yêu cầu', 'Tự kiểm tra và xin nhận xét']) { const li = document.createElement('li'); li.textContent = criterion; $('practice-rubric').appendChild(li); } $('drawing-pad').hidden = currentSubject !== 'art'; drawingPad.load(progress?.practiceResponse?.artifact); $('practice-response').value = progress?.practiceResponse?.text || lesson.practiceTemplate || ''; $('practice-status').textContent = progress?.practiceResponse ? 'Đã lưu ghi chép · Chờ người lớn nhận xét' : ''; practiceDialog.showModal(); const list = $('practice-history'); list.replaceChildren(); try { const entries = cloud.account ? (await cloud.request('/practice')).entries : Object.entries(progress.practiceHistory || {}).map(([lesson_id, value]) => ({ lesson_id, body: value.text, artifact: value.artifact })); for (const entry of entries) { const item = document.createElement('p'); const savedLesson = activeCourse().lessons.find(lesson => lesson.id === entry.lesson_id); item.textContent = `${savedLesson ? 'Bài ' + savedLesson.level + ' · ' + savedLesson.title : 'Bài thực hành đã lưu'}: ${entry.body}`; if (entry.artifact?.strokes?.length) { const count = document.createElement('small'); count.textContent = ` · Bản vẽ đã lưu: ${entry.artifact.strokes.length} nét`; item.appendChild(count); const preview = document.createElement('canvas'); preview.width = 1000; preview.height = 600; preview.className = 'drawing-preview'; preview.setAttribute('aria-label', 'Bản vẽ đã lưu'); renderDrawing(preview, entry.artifact); item.appendChild(preview); } list.appendChild(item); } } catch { list.textContent = 'Chưa tải được các bài đã lưu.'; }
};
$('practice-close').onclick = () => practiceDialog.close();
$('practice-save').onclick = async () => {
  if (cloudBusy) return; const text = $('practice-response').value, artifact = currentSubject === 'art' ? drawingPad.value() : null;
  if (cloud.account) { cloudBusy = true; $('practice-save').disabled = true; try { await cloud.flush(); await cloud.mutate('/practice', { grade: currentGrade, subject: currentSubject, lessonId: currentLesson().id, text, artifact }); $('practice-status').textContent = 'Đã lưu trực tuyến · Chờ người lớn nhận xét'; } catch (error) { $('practice-status').textContent = error.message; } finally { cloudBusy = false; $('practice-save').disabled = false; } return; }
  subjectProgress[currentSubject].practiceResponse = { text, ...(artifact ? { artifact } : {}), status: 'submitted', updatedAt: Date.now() }; saveProgress(); $('practice-status').textContent = 'Đã lưu trên máy này · Chờ người lớn nhận xét';
};
const ray = new THREE.Raycaster(), pointer = new THREE.Vector2(), ground = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), v = new THREE.Vector3();
const leaveSeat = document.createElement('button'); leaveSeat.id = 'leave-seat'; leaveSeat.className = 'hidden'; leaveSeat.textContent = '↑ Đứng dậy · chọn chỗ khác'; document.body.appendChild(leaveSeat);
leaveSeat.onclick = () => { seated = false; seatNumber = null; target = null; updateUI(); };
const cameraFocus = new THREE.Vector3(0, 0, 0);
let classroomFrame = classroomView(viewport, false), studyFrame = studyBoardView(viewport, false); const cameraShift = new THREE.Vector2();
function updateStudyDock() { document.body.style.setProperty('--study-center', `${studyFrame.frame.left + studyFrame.frame.width / 2}px`); document.body.style.setProperty('--study-width', `${studyFrame.frame.width}px`); }
updateStudyDock();
const studyActions = document.createElement('div'); studyActions.className = 'study-actions'; studyActions.append(changeSubject, leaveSeat); lessonNavigation.append(studyActions);
function toast(t) { $('toast').textContent = t; $('toast').style.opacity = 1; clearTimeout(toast.timer); toast.timer = setTimeout(() => $('toast').style.opacity = 0, 3500); }
playgroundController = new PlaygroundController({
  playground, player, toast,
  canInteract: () => !!profile && mode === 'yard' && activeSchool === 'primary' && !cloudBusy && !answerDialog.open && !rankingDialog.open && !subjectDialog.open && $('login').classList.contains('hidden'),
  walkTo: point => { walkQueue = []; target = point; seated = false; seatNumber = null; },
  onChange: () => { target = null; seated = false; seatNumber = null; updateUI(); },
  sync: () => void multiplayer.sync?.()
});
const speechBubbles = new SpeechBubbles({ now: () => multiplayer.serverNow() });
studentChat = new StudentChat({ multiplayer, onFocus: () => Object.keys(keys).forEach(k => keys[k] = false), onMessage: message => speechBubbles.push(message) });
multiplayer.getChatKnownIds = mode => studentChat.knownIds(mode);
multiplayer.onPresence = (data, sent) => { playgroundController.reconcile(data, sent); studentChat.receive(data, sent); };
multiplayer.onConnectionChange = connected => { playgroundController.connected = connected; playgroundController.refresh(); studentChat.setConnection(connected); };
function updateUI() { const studying = mode === 'class' && seated; document.body.classList.toggle('studying', studying); leaveSeat.classList.toggle('hidden', !studying); player.visible = !studying; drumButton.style.display = mode === 'yard' && activeSchool === 'primary' && !studying ? 'grid' : 'none'; atmosphereButton.style.display = !studying ? 'grid' : 'none'; emoteManager.setVisible(!studying && $('login').classList.contains('hidden')); $('location-text').textContent = mode === 'class' ? (seated ? `${currentGrade === 1 ? 'Lớp 1A' : 'Lớp ' + currentGrade} · Chỗ ngồi ${seatNumber} / 40` : `Lớp ${currentGrade === 1 ? '1A' : currentGrade} · ${currentGrade >= 6 ? 'Thầy Thái đang đợi em' : 'Cô đang đợi em'}, chọn chỗ ngồi`) : activeSchool === 'secondary' ? (player.position.z > 7 ? 'Cổng trường THCS' : 'Sân trường THCS · Nhà học 2 tầng') : player.position.z > 7 ? 'Cổng trường tiểu học · Đi ra cổng, sang phải để đến THCS' : player.position.z < -3 ? 'Hành lang lớp 1A' : 'Sân trường tiểu học'; const near = mode === 'yard' && player.position.distanceTo(new THREE.Vector3(schoolCenter(activeSchool) + 4.4, 0, -5)) < 2.5; $('interaction').classList.toggle('hidden', !near); $('interaction-text').textContent = activeSchool === 'secondary' ? 'Thầy Thái đang đợi em ở cửa lớp' : 'Cô đang đợi em ở cửa lớp'; $('interact').innerHTML = activeSchool === 'secondary' ? 'Chào Thầy Thái & vào lớp <b>↗</b>' : 'Chào cô & vào lớp <b>↗</b>'; }
async function enterClass() {
  if (cloudBusy) return;
  const entryGrade = activeSchool === 'secondary' ? 6 : (currentGrade >= 6 ? (primaryGrade || 1) : currentGrade);
  if (currentGrade !== entryGrade) {
    if (cloud.account) { cloudBusy = true; try { await cloud.flush(); await cloud.mutate('/grade', { grade: entryGrade }); } catch (error) { toast(error.message); return; } finally { cloudBusy = false; } }
    else { saveProgress(); const state = { grade: currentGrade, primaryGrade, subject: currentSubject, subjects: subjectProgress, otherGrades: otherGradeProgress }; selectGrade(state, entryGrade); currentGrade = state.grade; primaryGrade = state.primaryGrade; currentSubject = state.subject; subjectProgress = state.subjects; otherGradeProgress = state.otherGrades; restoreSubject(); renderSubjectGrid(); }
  }
  clearWalk(); playgroundController.leave(false); mode = 'class'; yard.visible = false; room.visible = true; classroomTeacher.visible = currentGrade < 6; secondaryClassroomTeacher.visible = currentGrade >= 6; player.position.set(0, 0, 7); target = null; seated = false; $('back').classList.remove('hidden'); $('scene-description').innerHTML = currentGrade >= 6 ? 'Thầy Thái và các bạn đang đợi em.<br>Chạm vào một chiếc ghế để chọn chỗ ngồi nhé!' : 'Cô và các bạn đang đợi em.<br>Chạm vào một chiếc ghế để chọn chỗ ngồi nhé!'; toast(currentGrade >= 6 ? 'Em chào Thầy Thái ạ! — Thầy mời em vào lớp, chọn một chỗ ngồi nhé.' : 'Em chào cô ạ! — Cô mời em vào lớp, chọn một chỗ ngồi nhé.'); updateUI();
}
$('interact').onclick = enterClass; $('back').onclick = () => { clearWalk(); activeSchool = currentGrade >= 6 ? 'secondary' : 'primary'; classroomTeacher.visible = false; secondaryClassroomTeacher.visible = false; mode = 'yard'; yard.visible = true; room.visible = false; player.position.set(schoolCenter(activeSchool) + 4.4, 0, -4); target = null; seated = false; seatNumber = null; $('back').classList.add('hidden'); $('scene-description').innerHTML = activeSchool === 'secondary' ? 'Ra cổng rồi đi sang trái để về trường tiểu học.' : 'Đi ra cổng, sang phải để đến trường THCS hai tầng.'; updateUI(); };
renderer.domElement.addEventListener('pointerdown', e => { if (!profile || cloudBusy || document.querySelector('dialog[open]') || answerDialog.open || rankingDialog.open || subjectDialog.open || playgroundController.busy) return; pointer.set((e.clientX - viewport.left) / viewport.width * 2 - 1, -(e.clientY - viewport.top) / viewport.height * 2 + 1); ray.setFromCamera(pointer, camera); if (mode === 'yard' && activeSchool === 'primary') { if (campusGroup?.userData?.drumGroup) { const drumHit = ray.intersectObjects(campusGroup.userData.drumGroup.children, true)[0]; if (drumHit) { strikeDrum(); return; } } const hit = ray.intersectObjects(playground.hitTargets)[0]; if (hit) { playgroundController.choose(hit.object.userData.activitySlot); return; } playgroundController.leave(false); } if (seated) { const hit = ray.intersectObject(lessonBoard)[0]; if (hit) { const x = hit.uv.x * 2400, y = (1 - hit.uv.y) * 840; const ex = visibleExercises().find(ex => x >= ex.x && x <= ex.x + ex.w && y >= ex.y && y <= ex.y + ex.h); if (ex) openExercise(ex); } return; } if (mode === 'class') { const hit = ray.intersectObjects(seatTargets)[0]; if (hit) { const seat = seats.find(s => s.n === hit.object.userData.seat); target = new THREE.Vector3(seat.x, 0, seat.z); seatNumber = seat.n; seated = false; for (const s of seats) { s.hit.material.color.set(s.n === seat.n ? '#e9b55c' : '#b5c597'); s.hit.material.opacity = s.n === seat.n ? .38 : .08; } toast(`Đang đến chỗ ngồi số ${seat.n}…`); return; } } if (ray.ray.intersectPlane(ground, v)) { if (mode === 'yard') walkCampusTo(v); else { clearWalk(); target = v.clone(); target.x = THREE.MathUtils.clamp(target.x, -8, 8); target.z = THREE.MathUtils.clamp(target.z, -4.7, 7); } seated = false; seatNumber = null; } });
window.addEventListener('keydown', e => { if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || cloudBusy || document.querySelector('dialog[open]') || answerDialog.open || rankingDialog.open || subjectDialog.open || mathRoadmap.open || practiceDialog.open) return; if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright', 'escape'].includes(e.key.toLowerCase()) && !playgroundController.busy) playgroundController.leave(false); keys[e.key.toLowerCase()] = true; if (e.key.startsWith('Arrow')) e.preventDefault(); if (e.key.toLowerCase() === 'e' && !$('interaction').classList.contains('hidden')) enterClass(); }); window.addEventListener('keyup', e => keys[e.key.toLowerCase()] = false); window.addEventListener('blur', () => Object.keys(keys).forEach(k => keys[k] = false)); document.querySelectorAll('[data-key]').forEach(b => { b.onpointerdown = e => { e.preventDefault(); b.setPointerCapture(e.pointerId); playgroundController.leave(false); keys[b.dataset.key] = true; }; b.onpointerup = b.onpointercancel = () => keys[b.dataset.key] = false; });
document.querySelectorAll('#colors button').forEach(b => b.onclick = () => { color = b.dataset.color; document.querySelectorAll('#colors button').forEach(x => x.classList.toggle('selected', x === b)); });
function restorePlayerWorld(raw) { playgroundController.leave(false); const state = restoreWorldState(raw, seats); mode = state.mode; activeSchool = state.mode === 'class' && raw?.school === 'secondary' ? 'secondary' : schoolAt({ x: state.position[0] }); walkQueue = []; seated = state.seated; seatNumber = state.seatNumber; player.position.fromArray(state.position); player.rotation.y = state.rotation; target = state.target ? new THREE.Vector3().fromArray(state.target) : null; if (mode === 'yard' && target) walkCampusTo(target); Object.keys(keys).forEach(k => keys[k] = false); yard.visible = mode === 'yard'; room.visible = mode === 'class'; classroomTeacher.visible = mode === 'class' && currentGrade < 6; secondaryClassroomTeacher.visible = mode === 'class' && currentGrade >= 6; $('back').classList.toggle('hidden', mode === 'yard'); $('scene-description').innerHTML = mode === 'class' ? (currentGrade >= 6 ? 'Thầy Thái và các bạn đang đợi em.<br>Chạm vào một chiếc ghế để chọn chỗ ngồi nhé!' : 'Cô và các bạn đang đợi em.<br>Chạm vào một chiếc ghế để chọn chỗ ngồi nhé!') : 'Qua cánh cổng nhỏ, mở ra một thế giới lớn.<br>Cùng khám phá ngôi trường của chúng mình nhé!'; for (const s of seats) { s.hit.material.color.set(s.n === seatNumber ? '#e9b55c' : '#b5c597'); s.hit.material.opacity = s.n === seatNumber ? .38 : .08; } updateUI(); if (state.chooseSubject) showSubjects(); }
function applyProfile(p) { if (profile) saveProgress(); const previous = savedPlayers.find(entry => progressKey(entry.name) === progressKey(p.name)); for (const dialog of [answerDialog, subjectDialog, rankingDialog, mathRoadmap, practiceDialog]) if (dialog.open) dialog.close(); profile = { ...p, avatar: normalizeAvatar(p.avatar ?? previous?.avatar ?? { grade: currentGrade }) }; color = profile.color; loadProgress(p.name); restorePlayerWorld(previous?.world); applyStudentAppearance(player, profile.avatar, p.color); $('profile').lastElementChild.textContent = p.name; $('name-tag').textContent = p.name; $('login').classList.add('hidden'); toast(previous ? `Chào mừng ${p.name} quay lại! Vị trí và bài học của em đã được giữ.` : `Chào ${p.name}! Chạm vào sân để bắt đầu khám phá.`); }
$('player-name').addEventListener('input', () => { const remembered = savedPlayers.find(p => progressKey(p.name) === progressKey($('player-name').value)); if (remembered && /^#[a-f0-9]{6}$/i.test(remembered.color)) { color = remembered.color; setAvatarDraft(remembered.avatar); document.querySelectorAll('#colors button').forEach(b => b.classList.toggle('selected', b.dataset.color === color)); } });
$('login-form').onsubmit = e => { e.preventDefault(); const name = $('player-name').value.trim(); if (!name) { $('player-name').focus(); return; } const p = { name, color, avatar: normalizeAvatar(avatarDraft) }; try { localStorage.setItem('mao-dien-profile', JSON.stringify(p)); localStorage.setItem('mao-dien-auth-mode', 'local'); } catch { } applyProfile(p); syncStatus.textContent = 'Chơi trên máy này'; }; $('profile').onclick = () => { if (cloud.account) { accountDialog.showModal(); return; } authCard.classList.add('hidden'); localForm.classList.remove('hidden'); $('login').classList.remove('hidden'); $('player-name').value = profile?.name || ''; setAvatarDraft(profile?.avatar); };
let audioContext = null, soundOn = true;
try { soundOn = localStorage.getItem('mao-dien-sound') !== 'off'; } catch { }
const yardMusic = new YardMusic({ onFocus: () => Object.keys(keys).forEach(key => keys[key] = false), onEnable: () => { if (!soundOn) toggleSound(); } });
function updateYardMusic() { yardMusic.update({ session: profile ? (profile.id ? 'account:' + profile.id : 'local:' + profile.name) : null, enabled: soundOn, active: !!profile && mode === 'yard' && $('login').classList.contains('hidden') && !document.querySelector('dialog[open]') }); }
const rewardSoundButton = document.createElement('button'); rewardSoundButton.type = 'button'; rewardSoundButton.id = 'reward-sound'; answerDialog.appendChild(rewardSoundButton);
function updateSoundButtons() { for (const button of [$('sound'), rewardSoundButton]) { button.textContent = soundOn ? '♪' : '♫'; button.setAttribute('aria-label', soundOn ? 'Tắt âm thanh' : 'Bật âm thanh'); button.setAttribute('aria-pressed', String(soundOn)); button.title = soundOn ? 'Tắt âm thanh' : 'Bật âm thanh'; } rewardSoundButton.textContent = soundOn ? '♪ Âm thanh: bật' : '♫ Âm thanh: tắt'; }
function toggleSound() { soundOn = !soundOn; updateYardMusic(); try { localStorage.setItem('mao-dien-sound', soundOn ? 'on' : 'off'); } catch { } if (!soundOn) { lessonAudio.stop(); audioContext?.suspend(); window.speechSynthesis?.cancel(); } updateSoundButtons(); }
$('sound').onclick = rewardSoundButton.onclick = toggleSound; updateSoundButtons();
async function playReward() {
  if (!soundOn) return; try {
    audioContext ??= new AudioContext(); await audioContext.resume(); if (!soundOn) return; const now = audioContext.currentTime;
    // A bright, short fanfare with a soft burst of applause.
    [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5].forEach((frequency, i) => { const oscillator = audioContext.createOscillator(), gain = audioContext.createGain(); oscillator.type = 'triangle'; oscillator.frequency.value = frequency; const start = now + i * .14; gain.gain.setValueAtTime(0, start); gain.gain.linearRampToValueAtTime(.085, start + .015); gain.gain.exponentialRampToValueAtTime(.001, start + .38); oscillator.connect(gain); gain.connect(audioContext.destination); oscillator.start(start); oscillator.stop(start + .4); });
    const buffer = audioContext.createBuffer(1, audioContext.sampleRate * .12, audioContext.sampleRate); const samples = buffer.getChannelData(0); for (let i = 0; i < samples.length; i++)samples[i] = (Math.random() * 2 - 1) * Math.exp(-i / (samples.length * .18));
    for (let i = 0; i < 9; i++) { const source = audioContext.createBufferSource(), gain = audioContext.createGain(); source.buffer = buffer; gain.gain.value = .12; source.connect(gain); gain.connect(audioContext.destination); source.start(now + .65 + i * .095); }
    if ('speechSynthesis' in window) { const voices = speechSynthesis.getVoices(); const voice = voices.find(v => v.lang.toLowerCase().startsWith('vi')); if (voice) { speechSynthesis.cancel(); const praise = new SpeechSynthesisUtterance(`Giỏi lắm! ${teacherCall()} khen em!`); praise.lang = 'vi-VN'; praise.voice = voice; praise.rate = .95; setTimeout(() => { if (soundOn) speechSynthesis.speak(praise); }, 1000); } }
  } catch { /* Keep the visual reward available if browser audio is unavailable. */ }
}
function celebrateCorrect() {
  answerDialog.querySelector('.celebration')?.remove(); const celebration = document.createElement('div'); celebration.className = 'celebration'; celebration.setAttribute('aria-hidden', 'true'); const banner = document.createElement('div'); banner.className = 'reward-banner'; banner.innerHTML = '<span style="font-size:22px;display:block;margin-bottom:2px;">🌸 10 🌸</span>★ HOAN HÔ: ĐIỂM 10 BÉ NGOAN ★'; celebration.appendChild(banner); if (profile) { profile.stars = (profile.stars || 0) + 1; scoreBadge.textContent = `★ ${score} điểm · 🌸 ${profile.stars} hoa · Bài ${lessonLevel}`; } const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduced) for (let i = 0; i < 65; i++) { const piece = document.createElement('i'); piece.className = 'confetti'; piece.style.setProperty('--x', `${Math.random() * 100}vw`); piece.style.setProperty('--drift', `${(Math.random() - .5) * 350}px`); piece.style.setProperty('--delay', `${Math.random() * .4}s`); piece.style.setProperty('--spin', `${Math.random() * 1080 - 540}deg`); piece.style.background = ['#f2ba54', '#75b99b', '#e88b99', '#8aaee1', '#f3e7ac'][i % 5]; celebration.appendChild(piece); }
  answerDialog.appendChild(celebration); setTimeout(() => celebration.remove(), 2800); void playReward();
}
let last = performance.now(); function animate(now) {
  requestAnimationFrame(animate);
  const dt = Math.min((now - last) / 1000, .05);
  last = now;
  updateYardMusic();
  let playerMoving = false;
  if (profile && !cloudBusy && !answerDialog.open && !rankingDialog.open && !subjectDialog.open && !playgroundController.busy && !playgroundController.active && $('login').classList.contains('hidden')) {
    const move = new THREE.Vector3((keys.d || keys.arrowright ? 1 : 0) - (keys.a || keys.arrowleft ? 1 : 0), 0, (keys.s || keys.arrowdown ? 1 : 0) - (keys.w || keys.arrowup ? 1 : 0));
    if (move.lengthSq()) {
      clearWalk(); seated = false; seatNumber = null; move.normalize();
    } else if (target) {
      move.subVectors(target, player.position); move.y = 0;
      if (move.length() < .12) {
        player.position.copy(target); target = null;
        if (mode === 'yard') { target = walkQueue.shift() ?? null; if (!target) playgroundController.arrive(); }
        if (mode === 'class' && seatNumber) {
          seated = true; player.rotation.y = Math.PI; toast(`Em đã ngồi vào chỗ số ${seatNumber}. Hãy chọn môn học nhé!`); showSubjects();
        }
      } else move.normalize();
    }
    if (move.lengthSq() && !seated && !playgroundController.active) {
      playerMoving = true;
      walkTime += dt * 12;
      const previous = { x: player.position.x, z: player.position.z };
      player.position.addScaledVector(move, dt * 3.7);
      if (mode === 'yard') {
        const allowed = moveWithinCampus(previous, player.position, activeSchool);
        player.position.x = allowed.x; player.position.z = allowed.z;
      }
      player.rotation.y = Math.atan2(move.x, move.z);
      player.position.y = Math.abs(Math.sin(walkTime)) * 0.04;
      player.children[3].rotation.x = Math.sin(walkTime) * 0.55;
      player.children[4].rotation.x = -Math.sin(walkTime) * 0.55;
      player.children[5].position.z = 0.07 + Math.sin(player.children[3].rotation.x) * 0.14;
      player.children[6].position.z = 0.07 + Math.sin(player.children[4].rotation.x) * 0.14;
      player.children[7].rotation.x = -Math.sin(walkTime) * 0.55;
      player.children[8].rotation.x = Math.sin(walkTime) * 0.55;
    } else {
      player.position.y = seated ? -.15 : 0;
      if (activeEmote && now < activeEmote.until) {
        if (activeEmote.type === 'wave') {
          player.children[8].rotation.z = -1.6 + Math.sin(now * .012) * .4;
          player.children[8].rotation.x = 0;
        } else if (activeEmote.type === 'bow') {
          player.children[0].rotation.x = .28;
          player.children[7].rotation.x = -1.1; player.children[8].rotation.x = -1.1;
          player.children[7].rotation.z = .4; player.children[8].rotation.z = -.4;
        } else if (activeEmote.type === 'clap') {
          player.children[7].rotation.x = -.95; player.children[8].rotation.x = -.95;
          const c = Math.sin(now * .02) * .28;
          player.children[7].rotation.y = .35 + c; player.children[8].rotation.y = -.35 - c;
        } else if (activeEmote.type === 'flower') {
          player.children[7].rotation.z = 1.65; player.children[8].rotation.z = -1.65;
          player.children[7].rotation.x = -.4; player.children[8].rotation.x = -.4;
        }
      } else {
        player.children[0].rotation.x = 0;
        player.children[7].rotation.z = 0; player.children[8].rotation.z = 0;
        player.children[7].rotation.y = 0; player.children[8].rotation.y = 0;
        player.children[3].rotation.x *= 0.82;
        player.children[4].rotation.x *= 0.82;
        player.children[5].position.z = 0.07;
        player.children[6].position.z = 0.07;
        player.children[7].rotation.x *= 0.82;
        player.children[8].rotation.x *= 0.82;
        activeEmote = null;
      }
    }
    if (mode === 'yard') {
      const transfer = campusTransfer(player.position, activeSchool);
      if (transfer) {
        activeSchool = transfer.school; clearWalk();
        player.position.set(transfer.x, 0, transfer.z);
        player.rotation.y = Math.PI;
        toast(activeSchool === 'secondary' ? 'Em đã đến cổng trường THCS — ngôi trường hai tầng!' : 'Em đã trở về cổng trường tiểu học.');
        $('scene-description').textContent = activeSchool === 'secondary' ? 'Khám phá trường THCS hai tầng. Ra cổng rồi đi sang trái để về trường tiểu học.' : 'Ra cổng rồi đi sang phải để đến trường THCS bên cạnh.';
        saveProgress(); void multiplayer.sync?.();
      }
    } else {
      player.position.x = THREE.MathUtils.clamp(player.position.x, -8, 8);
      player.position.z = THREE.MathUtils.clamp(player.position.z, -4.7, 7);
    }
  }
  const riders = [...multiplayer.remotePlayers.values(), { mode, activitySlot: playgroundController.activitySlot, activityMotion: playgroundController.activityMotion }];
  playground.update(multiplayer.serverNow() / 1000, riders);
  const chatEnabled = !!profile && $('login').classList.contains('hidden');
  speechBubbles.setContext({ profile, mode, enabled: chatEnabled });
  studentChat.update({ profile, mode, enabled: chatEnabled });
  playgroundController.update(!!profile && mode === 'yard' && activeSchool === 'primary' && $('login').classList.contains('hidden') && $('interaction').classList.contains('hidden'));
  updateUI();
  if (playgroundController.active) $('location-text').textContent = 'Sân trường · ' + playground.slots.get(playgroundController.activitySlot).label;
  const studying = mode === 'class' && seated;
  const riding = mode === 'yard' && playgroundController.isRide;
  document.body.classList.toggle('school-overview', mode === 'yard' && !riding);
  const classroomOverview = mode === 'class' && !studying;
  document.body.classList.toggle('in-classroom', mode === 'class');
  document.body.classList.toggle('classroom-overview', classroomOverview);
  document.body.classList.toggle('playing-ride', riding);
  const onSwing = playgroundController.activitySlot?.startsWith('swing-');
  const rideSite = onSwing ? rideCenters.swing : rideCenters.seesaw;
  const rideCenter = new THREE.Vector3(rideSite.x, 1.2, rideSite.z);
  const outdoorCenter = schoolCenter(activeSchool);
  const desired = studying ? new THREE.Vector3().fromArray(studyFrame.position) : riding ? new THREE.Vector3(rideCenter.x, 12, rideCenter.z + 10) : mode === 'yard' ? new THREE.Vector3(outdoorCenter, 21, 27) : new THREE.Vector3().fromArray(classroomFrame.position);
  const focus = studying ? new THREE.Vector3(0, 2.55, -7.59) : riding ? rideCenter : mode === 'yard' ? new THREE.Vector3(outdoorCenter, 2.6, -0.5) : new THREE.Vector3().fromArray(classroomFrame.focus);
  const blend = 1 - Math.exp(-dt * 3.4);
  cameraShift.lerp(studying ? new THREE.Vector2(...studyFrame.offset) : classroomOverview ? new THREE.Vector2(...classroomFrame.offset) : new THREE.Vector2(), blend);
  camera.setViewOffset(viewport.width, viewport.height, cameraShift.x, cameraShift.y, viewport.width, viewport.height);
  scene.fog.near = classroomOverview ? Math.max(48, classroomFrame.distance + 18) : 56; scene.fog.far = classroomOverview ? scene.fog.near + 75 : 148;
  camera.position.lerp(desired, blend);
  const lightCenter = mode === 'yard' ? outdoorCenter : 0;
  const moodSun = (ATMOSPHERE_MOODS[atmosphereMoodId] || ATMOSPHERE_MOODS.morning).sunOffset;
  sun.position.set(lightCenter + moodSun[0], moodSun[1], moodSun[2]); sun.target.position.x = lightCenter; sun.target.updateMatrixWorld();
  // Keep the sky inside the far plane when the classroom view pulls back on phones.
  if (mode === 'class') skyDome.position.copy(camera.position); else skyDome.position.set(0, 0, 0);
  cameraFocus.lerp(focus, blend); camera.lookAt(cameraFocus); camera.fov = THREE.MathUtils.lerp(camera.fov, 38, blend); camera.updateProjectionMatrix();

  classroomTeacher.children[8].rotation.z = -.65 + Math.sin(now * .002) * .35;
  secondaryClassroomTeacher.children[8].rotation.z = -.65 + Math.sin(now * .002) * .35;
  classroomTeacher.children[8].rotation.x = Math.sin(now * .0016) * .25;
  classroomTeacher.rotation.y = Math.sin(now * .0007) * .18;

  secondaryTeacher.children[8].rotation.z = -.5 + Math.sin(now * .0025) * .25;
  teacherOutside.children[8].rotation.z = -.5 + Math.sin(now * .0025) * .25;
  teacherOutside.children[8].rotation.x = Math.sin(now * .002) * .2;

  const reduceAvatarMotion = avatarMotionPreference.matches;
  const nowSec = now * 0.001;
  for (const human of [player, teacherOutside, secondaryTeacher, secondaryClassroomTeacher, classroomTeacher]) animateHumanDetails(human, nowSec, reduceAvatarMotion);
  const playerGlbState = seated ? 'sit' : (playerMoving ? 'walk' : (activeEmote?.type === 'wave' ? 'wave' : 'idle'));
  updateAvatarGLBAnimation(player, playerGlbState, dt, nowSec, reduceAvatarMotion);
  updateAvatarGLBAnimation(teacherOutside, 'wave', dt, nowSec, reduceAvatarMotion);
  updateAvatarGLBAnimation(secondaryTeacher, 'wave', dt, nowSec, reduceAvatarMotion);
  updateAvatarGLBAnimation(classroomTeacher, 'wave', dt, nowSec, reduceAvatarMotion);
  updateAvatarGLBAnimation(secondaryClassroomTeacher, 'wave', dt, nowSec, reduceAvatarMotion);
  animateSky(skyDome, now);
  animateEnv(now, clouds, particles, groundDecor, butterflies, petals, pigeons, player.position);
  if (!reduceAvatarMotion) {
    updateFoliageWind(now);
    animateFlag(flagMesh, now);
    animateFlag(secondaryFlagMesh, now);
    if (mode === 'class' && room.userData.fans) {
      for (const fan of room.userData.fans) fan.rotation.y += dt * 3.8;
    }
  }
  updateSchoolClocks(clockHands);
  if (destPin) {
    destPin.position.y = 1.45 + Math.sin(now * 0.005) * 0.14;
    destPin.rotation.y += dt * 1.9;
  }

  const pos = player.position.clone().add(new THREE.Vector3(0, 2.1, 0)).project(camera);
  const namePoint = screenPoint(pos, viewport);
  $('name-tag').style.left = namePoint.x + 'px';
  $('name-tag').style.top = namePoint.y + 'px';
  $('name-tag').style.display = profile && !studying ? 'block' : 'none';
  multiplayer.update(dt, camera, mode, viewport);
  speechBubbles.update({ camera, localPlayer: player, localId: multiplayer.clientId, remotes: multiplayer.remotePlayers, viewport });
  destination.scale.setScalar(1 + Math.sin(now * .0035) * .10);
  renderer.render(scene,camera);
  if (updateStudyAd(studying && profile && seatNumber != null && !$('avatar-editor')?.open &&
    $('login').classList.contains('hidden') && exercises.length > 0 &&
    exercises.every(exercise => exercise.prompt))) resizeWorld();
} camera.position.set(0, 21, 27); requestAnimationFrame(animate);
function resizeWorld() { viewport = gameViewport(); classroomFrame = classroomView(viewport, false); studyFrame = studyBoardView(viewport, false); updateStudyDock(); camera.aspect = viewport.width / viewport.height; camera.updateProjectionMatrix(); renderer.setSize(viewport.width, viewport.height); }
window.addEventListener('resize', resizeWorld);
window.addEventListener('scroll', () => { viewport = gameViewport(); }, { passive: true });

function flushWorld() { if (!profile) return; const fingerprint = JSON.stringify(snapshotWorld()); if (fingerprint !== lastWorldFingerprint) saveProgress(); }
setInterval(flushWorld, 750);
window.addEventListener('pagehide', flushWorld);
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') flushWorld(); });
window.addEventListener('blur', flushWorld);

const syncStatus = document.createElement('div'); syncStatus.id = 'sync-status'; syncStatus.textContent = 'Chơi trên máy này'; document.body.appendChild(syncStatus);
const authCard = document.createElement('form'); authCard.id = 'account-form'; authCard.className = 'login-card'; authCard.innerHTML = `<div class="card-flower">✿</div><div class="eyebrow">LỚP 1A · CÙNG HỌC MỖI NGÀY</div><h2>Tài khoản của em</h2><p>Đăng nhập để tiếp tục bài học trên mọi thiết bị.</p><p class="public-learning-link"><a href="/hoc-lieu.html">Đọc bài học mẫu không cần đăng nhập ↗</a></p><div class="auth-tabs"><button type="button" data-auth="login" class="selected">Đăng nhập</button><button type="button" data-auth="register">Tạo tài khoản</button><button type="button" data-auth="change-password">Đổi mật khẩu</button></div><label for="account-username">Tên đăng nhập</label><input id="account-username" autocomplete="username" minlength="3" maxlength="24" pattern="[a-zA-Z0-9_]{3,24}" required placeholder="Ví dụ: minh_anh_1a"><label for="account-password" id="account-password-label">Mật khẩu</label><input id="account-password" type="password" autocomplete="current-password" minlength="8" maxlength="128" required placeholder="Ít nhất 8 ký tự"><div id="new-password-fields" class="hidden"><label for="account-new-password">Mật khẩu mới</label><input id="account-new-password" type="password" autocomplete="new-password" minlength="8" maxlength="128" placeholder="Ít nhất 8 ký tự"><label for="account-confirm-new-password">Xác nhận mật khẩu mới</label><input id="account-confirm-new-password" type="password" autocomplete="new-password" minlength="8" maxlength="128" placeholder="Nhập lại mật khẩu mới"></div><div id="register-fields" class="hidden"><label for="account-name">Tên hiển thị trên nhân vật</label><input id="account-name" maxlength="20" placeholder="Ví dụ: Minh Anh"></div><p id="auth-error" role="alert"></p><button id="account-submit" type="submit" class="start">Đăng nhập & tiếp tục ↗</button><button id="play-local" type="button" class="text-button">Trải nghiệm trên máy này</button><small class="local-note">Điểm, môn học và vị trí được lưu theo tài khoản.</small>`; $('login').appendChild(authCard);
const localForm = $('login-form'); const returnToAccount = document.createElement('button'); returnToAccount.type = 'button'; returnToAccount.className = 'text-button'; returnToAccount.textContent = '← Đăng nhập tài khoản'; localForm.appendChild(returnToAccount);
const clearLocalBtn = document.createElement('button'); clearLocalBtn.type = 'button'; clearLocalBtn.className = 'text-button danger-link'; clearLocalBtn.textContent = 'Xóa hồ sơ trên máy này';
clearLocalBtn.onclick = () => {
  const targetName = $('player-name').value.trim() || profile?.name;
  if (!targetName) { toast('Chưa có tên hồ sơ để xóa.'); return; }
  if (!confirm(`Xóa hồ sơ "${targetName}" trên thiết bị này?`)) return;
  savedPlayers = savedPlayers.filter(p => progressKey(p.name) !== progressKey(targetName));
  try { localStorage.setItem('mao-dien-players', JSON.stringify(savedPlayers)); } catch { }
  if (profile && progressKey(profile.name) === progressKey(targetName)) {
    profile = null; try { localStorage.removeItem('mao-dien-profile'); } catch { }
    restorePlayerWorld(null); $('player-name').value = '';
    $('profile').lastElementChild.textContent = 'Chưa đặt tên';
    $('name-tag').textContent = 'Chưa đặt tên';
  }
  toast(`Đã xóa hồ sơ "${targetName}" trên máy.`);
  renderRanking();
};
localForm.appendChild(clearLocalBtn);
let authMode = 'login'; function showAccountForm() { localForm.classList.add('hidden'); authCard.classList.remove('hidden'); $('login').classList.remove('hidden'); }
$('play-local').onclick = () => { authCard.classList.add('hidden'); localForm.classList.remove('hidden'); }; returnToAccount.onclick = showAccountForm;
for (const button of authCard.querySelectorAll('[data-auth]')) button.onclick = () => {
  authMode = button.dataset.auth;
  authCard.querySelectorAll('[data-auth]').forEach(b => b.classList.toggle('selected', b === button));
  $('register-fields').classList.toggle('hidden', authMode !== 'register');
  $('new-password-fields').classList.toggle('hidden', authMode !== 'change-password');
  $('account-name').required = authMode === 'register';
  $('account-password-label').textContent = authMode === 'change-password' ? 'Mật khẩu hiện tại' : 'Mật khẩu';
  $('account-password').placeholder = authMode === 'change-password' ? 'Nhập mật khẩu đang dùng' : 'Ít nhất 8 ký tự';
  $('account-password').autocomplete = authMode === 'register' ? 'new-password' : 'current-password';
  $('account-submit').textContent = authMode === 'register' ? 'Tạo tài khoản & đến trường ↗' : authMode === 'change-password' ? 'Lưu mật khẩu mới ↗' : 'Đăng nhập & tiếp tục ↗';
  $('auth-error').textContent = '';
};
const accountDialog = document.createElement('dialog'); accountDialog.id = 'account-dialog'; accountDialog.innerHTML = `<h2>Tài khoản của em</h2><p id="account-details"></p><p>Em có thể đăng nhập cùng tài khoản trên thiết bị khác để tiếp tục học.</p><p id="account-error" role="alert"></p><button id="edit-avatar">Chỉnh nhân vật</button><button id="toggle-change-password">Đổi mật khẩu</button><div id="account-password-box" class="hidden change-password-box"><label for="dialog-old-password">Mật khẩu hiện tại</label><input id="dialog-old-password" type="password" autocomplete="current-password" placeholder="Nhập mật khẩu đang dùng"><label for="dialog-new-password">Mật khẩu mới</label><input id="dialog-new-password" type="password" autocomplete="new-password" minlength="8" maxlength="128" placeholder="Ít nhất 8 ký tự"><label for="dialog-confirm-password">Xác nhận mật khẩu mới</label><input id="dialog-confirm-password" type="password" autocomplete="new-password" minlength="8" maxlength="128" placeholder="Nhập lại mật khẩu mới"><p id="dialog-password-status" class="password-status" role="status"></p><div class="password-actions"><button type="button" id="save-new-password" class="primary-action-btn">Lưu mật khẩu mới</button><button type="button" id="cancel-password-box" class="text-button">Hủy</button></div></div><button id="logout-account">Lưu & đăng xuất</button><button id="delete-account">Xóa tài khoản này</button><button id="close-account">Tiếp tục học</button>`; document.body.appendChild(accountDialog);

let avatarDraft = normalizeAvatar(null);
const avatarSelectors = [];
function setAvatarDraft(value) { avatarDraft = normalizeAvatar(value); for (const select of avatarSelectors) select.value = avatarDraft.style; }
const avatarEditor = new AvatarEditor({ createPerson: () => person(new THREE.Group(), 0, 0, color, false, avatarDraft), onOpen: () => { target = null; for (const key in keys) keys[key] = false; } });
for (const host of [localForm, $('register-fields')]) {
  const wrap = document.createElement('div'); wrap.className = 'avatar-choice'; wrap.innerHTML = '<label>Kiểu nhân vật <select aria-label="Kiểu nhân vật"><option value="boy">Nam</option><option value="girl">Nữ</option></select></label><button type="button">Xem & chỉnh nhân vật</button>';
  const select = wrap.querySelector('select'); avatarSelectors.push(select); select.onchange = () => setAvatarDraft({ style: select.value });
  wrap.querySelector('button').onclick = () => avatarEditor.open({ ...avatarDraft, grade: avatarDraft.grade ?? currentGrade }, color, async (value, nextColor) => { setAvatarDraft(value); color = nextColor; document.querySelectorAll('#colors button').forEach(b => b.classList.toggle('selected', b.dataset.color === color)); });
  if (host === localForm) host.insertBefore(wrap, host.querySelector('[type="submit"]')); else host.appendChild(wrap);
}
$('edit-avatar').onclick = () => { const id = profile?.id; avatarEditor.open({ ...profile?.avatar, grade: profile?.avatar?.grade ?? currentGrade }, profile?.color, async (value, nextColor) => { if (cloudBusy || profile?.id !== id) throw new Error('Em thử mở lại phần nhân vật nhé.'); cloudBusy = true; try { await cloud.flush(); await cloud.mutate('/avatar', { avatar: value, color: nextColor }); if (cloud.pendingWorld) cloud.pendingWorld.color = nextColor; } finally { cloudBusy = false; } }); };

$('close-account').onclick = () => accountDialog.close(); $('logout-account').onclick = async () => { if (cloudBusy) return; cloudBusy = true; try { saveProgress(); await cloud.logout(); clearTimeout(nextLessonTimer); nextLessonTimer = null; profile = null; cloudPlayers = null; pendingAnswer = null; accountDialog.close(); for (const d of [answerDialog, subjectDialog, rankingDialog, mathRoadmap, practiceDialog]) if (d.open) d.close(); restorePlayerWorld(null); showAccountForm(); $('account-password').value = ''; syncStatus.textContent = 'Đã đăng xuất'; } catch (error) { $('account-error').textContent = error.message; } finally { cloudBusy = false; } };
$('toggle-change-password').onclick = () => {
  const box = $('account-password-box');
  const isHidden = box.classList.toggle('hidden');
  $('dialog-password-status').textContent = '';
  $('dialog-password-status').className = 'password-status';
  if (!isHidden) {
    $('dialog-old-password').value = '';
    $('dialog-new-password').value = '';
    $('dialog-confirm-password').value = '';
    $('dialog-old-password').focus();
  }
};
$('cancel-password-box').onclick = () => {
  $('account-password-box').classList.add('hidden');
  $('dialog-password-status').textContent = '';
};
$('save-new-password').onclick = async () => {
  if (cloudBusy) return;
  const oldPassword = $('dialog-old-password').value;
  const newPassword = $('dialog-new-password').value;
  const confirmPassword = $('dialog-confirm-password').value;
  const statusEl = $('dialog-password-status');
  statusEl.className = 'password-status error';
  if (!oldPassword) { statusEl.textContent = 'Em hãy nhập mật khẩu hiện tại.'; return; }
  if (!newPassword || newPassword.length < 8) { statusEl.textContent = 'Mật khẩu mới từ 8–128 ký tự.'; return; }
  if (newPassword !== confirmPassword) { statusEl.textContent = 'Mật khẩu xác nhận không khớp.'; return; }
  if (newPassword === oldPassword) { statusEl.textContent = 'Mật khẩu mới phải khác mật khẩu hiện tại.'; return; }
  cloudBusy = true;
  statusEl.textContent = 'Đang cập nhật mật khẩu…';
  statusEl.className = 'password-status';
  try {
    await cloud.request('/auth/change-password', 'POST', { oldPassword, newPassword });
    statusEl.className = 'password-status success';
    statusEl.textContent = 'Đổi mật khẩu thành công!';
    toast('Đã đổi mật khẩu thành công!');
    $('dialog-old-password').value = '';
    $('dialog-new-password').value = '';
    $('dialog-confirm-password').value = '';
    setTimeout(() => {
      $('account-password-box').classList.add('hidden');
      statusEl.textContent = '';
    }, 1800);
  } catch (error) {
    statusEl.className = 'password-status error';
    statusEl.textContent = error.message;
  } finally {
    cloudBusy = false;
  }
};
$('delete-account').onclick = async () => {
  if (!confirm('Em có chắc chắn muốn xóa tài khoản này không?\nMọi điểm số, bài làm và tiến độ học sẽ bị xóa vĩnh viễn và không thể khôi phục.')) return;
  if (cloudBusy) return;
  cloudBusy = true;
  try {
    await cloud.request('/auth/delete-account', 'POST', {});
    clearTimeout(nextLessonTimer); nextLessonTimer = null;
    profile = null; cloudPlayers = null; pendingAnswer = null;
    accountDialog.close();
    for (const d of [answerDialog, subjectDialog, rankingDialog, mathRoadmap, practiceDialog]) if (d.open) d.close();
    restorePlayerWorld(null);
    showAccountForm();
    $('account-password').value = '';
    syncStatus.textContent = 'Đã xóa tài khoản';
    toast('Đã xóa tài khoản thành công.');
    void refreshRanking();
  } catch (error) {
    $('account-error').textContent = error.message;
  } finally {
    cloudBusy = false;
  }
};
function applyCloudPayload(data, restoreWorld) {
  const state = data.state; const gradeChanged = currentGrade !== state.grade; const boardChanged = gradeChanged || currentSubject !== state.subject || lessonLevel !== state.subjects[state.subject].level; if (boardChanged || restoreWorld) { clearTimeout(nextLessonTimer); nextLessonTimer = null; } currentGrade = state.grade || 1; primaryGrade = state.primaryGrade || ((currentGrade >= 1 && currentGrade <= 5) ? currentGrade : 1); otherGradeProgress = structuredClone(state.otherGrades || {}); profile = { id: data.player.id, name: data.player.name, color: data.player.color, avatar: normalizeAvatar(data.player.avatar) }; score = state.score; currentSubject = state.subject; subjectProgress = structuredClone(state.subjects); lessonLevel = subjectProgress[currentSubject].level; setTasks(subjectProgress[currentSubject].tasks, !boardChanged && !restoreWorld); drawBoard(); if (gradeChanged || restoreWorld) renderSubjectGrid(); if (gradeChanged && !restoreWorld) updateUI(); scoreBadge.textContent = `★ ${score} điểm · Bài ${lessonLevel}`; applyStudentAppearance(player, profile.avatar, profile.color); $('profile').lastElementChild.textContent = profile.name; $('name-tag').textContent = profile.name; $('account-details').textContent = `${profile.name} · @${data.player.username}`;
  if (restoreWorld) { activeExercise = null; pendingAnswer = null; for (const d of [answerDialog, subjectDialog, rankingDialog, mathRoadmap, practiceDialog]) if (d.open) d.close(); restorePlayerWorld(state.world); lastWorldFingerprint = JSON.stringify(snapshotWorld()); } else if (activeExercise) activeExercise = exercises.find(ex => ex.id === activeExercise.id);

}
cloud.onPayload = applyCloudPayload; cloud.onStatus = status => { syncStatus.dataset.status = status; syncStatus.textContent = ({ saved: '☁ Đã lưu trực tuyến', saving: '☁ Đang đồng bộ…', offline: '⚠ Mất kết nối · Chưa đồng bộ', expired: 'Hãy đăng nhập lại', local: 'Chơi trên máy này' })[status]; }; cloud.onExpired = () => { clearTimeout(nextLessonTimer); profile = null; cloudPlayers = null; for (const d of [answerDialog, subjectDialog, rankingDialog, mathRoadmap, practiceDialog]) if (d.open) d.close(); showAccountForm(); };
authCard.onsubmit = async e => {
  e.preventDefault();
  if (cloudBusy) return;
  cloudBusy = true;
  $('account-submit').disabled = true;
  $('auth-error').textContent = '';
  try {
    if (authMode === 'change-password') {
      const username = $('account-username').value.trim();
      const oldPassword = $('account-password').value;
      const newPassword = $('account-new-password').value;
      const confirmPassword = $('account-confirm-new-password').value;
      if (!newPassword || newPassword.length < 8) throw new Error('Mật khẩu mới từ 8–128 ký tự.');
      if (newPassword !== confirmPassword) throw new Error('Mật khẩu xác nhận không khớp.');
      if (newPassword === oldPassword) throw new Error('Mật khẩu mới phải khác mật khẩu hiện tại.');
      await cloud.request('/auth/change-password', 'POST', { username, oldPassword, newPassword });
      $('account-password').value = '';
      $('account-new-password').value = '';
      $('account-confirm-new-password').value = '';
      authMode = 'login';
      authCard.querySelectorAll('[data-auth]').forEach(b => b.classList.toggle('selected', b.dataset.auth === 'login'));
      $('new-password-fields').classList.add('hidden');
      $('account-password-label').textContent = 'Mật khẩu';
      $('account-password').placeholder = 'Ít nhất 8 ký tự';
      $('account-submit').textContent = 'Đăng nhập & tiếp tục ↗';
      toast('Đã đổi mật khẩu thành công! Em đăng nhập bằng mật khẩu mới nhé.');
      $('auth-error').textContent = 'Đã đổi mật khẩu thành công! Em hãy nhập mật khẩu mới để đăng nhập.';
      return;
    }
    if (profile && !cloud.account) saveProgress();
    await cloud.auth(authMode, { username: $('account-username').value, password: $('account-password').value, name: $('account-name').value, color, avatar: avatarDraft });
    $('account-password').value = '';
    localStorage.setItem('mao-dien-auth-mode', 'account');
    $('login').classList.add('hidden');
    await refreshRanking();
    toast('Đã đăng nhập. Bài học của em được lưu trực tuyến.');
  } catch (error) {
    $('auth-error').textContent = error.message;
  } finally {
    cloudBusy = false;
    $('account-submit').disabled = false;
    updateLessonNavigation();
  }
};
async function refreshRanking() { if (!cloud.account) return; const notes = rankingDialog.querySelectorAll('.ranking-note'); notes[0].textContent = 'Bảng xếp hạng chung · Đang tải…'; try { const data = await cloud.request('/leaderboard'); cloudPlayers = data.players; notes[0].textContent = `Bảng xếp hạng chung · ${data.total} bạn tham gia`; notes[1].textContent = `Em đang ở hạng ${data.myRank} với ${data.myScore} điểm. Cùng điểm, cùng hạng. Hiển thị tối đa 200 bạn.`; renderRanking(); } catch (error) { notes[0].textContent = 'Chưa tải được bảng xếp hạng chung. Em thử lại nhé.'; } }
setInterval(() => { if (cloud.account && !cloudBusy) { cloud.flush().catch(() => { }); if (rankingDialog.open) void refreshRanking(); } }, 1500);
window.addEventListener('focus', () => { if (cloud.account && !cloudBusy) cloud.refresh().catch(error => toast(error.message)); });
window.addEventListener('online', () => { if (cloud.account) cloud.refresh().catch(error => toast(error.message)); });
showAccountForm();
async function restoreLogin() { const submit = $('account-submit'); submit.disabled = true; const connected = await cloud.restore(); if (connected) { $('login').classList.add('hidden'); void refreshRanking(); } else { try { if (localStorage.getItem('mao-dien-auth-mode') === 'local') { const p = JSON.parse(localStorage.getItem('mao-dien-profile')); if (p?.name && /^#[a-f0-9]{6}$/i.test(p.color)) { applyProfile(p); } } } catch { } } submit.disabled = false; }
void restoreLogin();

window.addEventListener('pagehide', () => { if (cloud.account && profile) cloud.flushOnExit(snapshotWorld(), profile.color); });
