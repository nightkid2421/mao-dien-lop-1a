import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { course, lessonInfo, buildCourseLesson, subjectForGrade } from '../src/curriculum/index.js';
import { lessonNotes, publicTaskEdits } from './public-lesson-notes.mjs';
import { publicV2Tasks, publicV2Notes } from './public-lesson-v2.mjs';

const worksheetNotes = slug => ({ ...lessonNotes[slug], ...publicV2Notes[slug] });

// Public lessons keep stable URLs and include topic-specific teaching notes.
export const selections = [
  // Grade 1
  { grade: 1, subject: 'math', level: 10, slug: 'toan-1-cong-trong-pham-vi-10', intro: 'Dùng que tính hoặc chấm tròn để ghép hai nhóm. Em thử đếm tất cả, rồi viết phép cộng tương ứng. Chỉ xem đáp án sau khi đã tự làm.' },
  { grade: 1, subject: 'vietnamese', level: 2, slug: 'tieng-viet-1-lam-quen-chu-a', intro: 'Quan sát kĩ nét chữ và phát âm rõ ràng từng tiếng có chữ ă. Em đọc to hai lượt trước khi mở gợi ý và đáp án.' },
  { grade: 1, subject: 'english', level: 2, slug: 'tieng-anh-1-chao-hoi-lam-quen', intro: 'Luyện nghe và đọc những câu chào hỏi tiếng Anh cơ bản hằng ngày, sau đó thực hành chào bố mẹ và bạn bè.' },
  { grade: 1, subject: 'nature', level: 2, slug: 'tnxh-1-gia-dinh-va-ngoi-nha', intro: 'Nhận biết các thành viên trong gia đình, đồ dùng quen thuộc trong ngôi nhà và cách giữ gìn nhà cửa gọn gàng, an toàn.' },
  // Grade 2
  { grade: 2, subject: 'vietnamese', level: 13, slug: 'tieng-viet-2-vuon-truong', intro: 'Đọc chậm câu chuyện một lần để hiểu sự việc. Sau đó đọc lại, tìm chi tiết trong bài trước khi trả lời. Khi kể lại, em dùng lời của mình.' },
  { grade: 2, subject: 'math', level: 2, slug: 'toan-2-on-so-va-tia-so-den-100', intro: 'Ôn tập cách đọc, viết, so sánh các số có hai chữ số và xác định vị trí số liền trước, số liền sau trên tia số đến 100.' },
  { grade: 2, subject: 'english', level: 2, slug: 'tieng-anh-2-chao-hoi-va-lam-quen', intro: 'Ôn tập mẫu câu giới thiệu tên, hỏi thăm sức khỏe và chào tạm biệt bằng tiếng Anh đơn giản, dễ nhớ.' },
  { grade: 2, subject: 'nature', level: 2, slug: 'tnxh-2-cac-the-he-trong-gia-dinh', intro: 'Tìm hiểu các thế hệ trong gia đình, thể hiện sự yêu thương, kính trọng ông bà bố mẹ và ghi nhớ nguyên tắc an toàn ở nhà.' },
  // Grade 3
  { grade: 3, subject: 'english', level: 1, slug: 'tieng-anh-3-chao-hoi', intro: 'Đọc các từ chào hỏi và chọn nghĩa phù hợp. Sau khi kiểm tra đáp án, em thử nói một lời chào với người thân và đổi lượt hỏi, đáp.' },
  { grade: 3, subject: 'math', level: 2, slug: 'toan-3-on-so-va-phep-tinh-den-1000', intro: 'Củng cố cấu tạo số có ba chữ số, đặt tính rồi tính cộng trừ có nhớ và giải bài toán có lời văn trong phạm vi 1000.' },
  { grade: 3, subject: 'vietnamese', level: 2, slug: 'tieng-viet-3-tu-chi-su-vat-hoat-dong', intro: 'Phân biệt từ chỉ sự vật, từ chỉ hoạt động và từ chỉ đặc điểm để đặt câu miêu tả sinh động, đúng ngữ pháp.' },
  { grade: 3, subject: 'informatics', level: 2, slug: 'tin-hoc-3-thong-tin-va-thiet-bi', intro: 'Làm quen với khái niệm thông tin, quyết định và các bộ phận cơ bản của máy tính như màn hình, bàn phím, chuột, thân máy.' },
  // Grade 4
  { grade: 4, subject: 'science', level: 1, slug: 'khoa-hoc-4-nuoc-va-khong-khi', intro: 'Đọc phần ghi nhớ, liên hệ với những điều em gặp hằng ngày rồi tự trả lời. Bài đọc giúp ôn kiến thức; các hoạt động quan sát hoặc thí nghiệm cần người lớn hướng dẫn.' },
  { grade: 4, subject: 'math', level: 2, slug: 'toan-4-on-so-va-phep-tinh-100000', intro: 'Luyện đọc, viết, làm tròn và thực hiện phép tính với các số đến 100 000, áp dụng vào bài toán tính giá trị biểu thức.' },
  { grade: 4, subject: 'vietnamese', level: 2, slug: 'tieng-viet-4-dong-tu', intro: 'Nhận diện động từ chỉ hoạt động, trạng thái trong đoạn văn và biết cách lựa chọn động từ giàu sức gợi khi viết câu.' },
  { grade: 4, subject: 'history', level: 2, slug: 'lich-su-dia-li-4-dia-phuong', intro: 'Làm quen với cách sử dụng bản đồ, xác định phương hướng và tìm hiểu truyền thống lịch sử, địa lí quê hương.' },
  // Grade 5
  { grade: 5, subject: 'math', level: 5, slug: 'toan-5-on-phan-so', intro: 'Khi rút gọn phân số, tìm số cùng chia hết tử số và mẫu số rồi chia cả hai cho số đó. Kiểm tra xem tử và mẫu còn cùng chia hết cho số lớn hơn 1 hay không.' },
  { grade: 5, subject: 'vietnamese', level: 2, slug: 'tieng-viet-5-dai-tu', intro: 'Hiểu công dụng của đại từ dùng để xưng hô, thay thế và tránh lặp từ giúp đoạn văn mạch lạc, tự nhiên hơn.' },
  { grade: 5, subject: 'science', level: 2, slug: 'khoa-hoc-5-dat-va-hon-hop-chat', intro: 'Tìm hiểu thành phần của đất, vai trò của đất với cây trồng và phân biệt hỗn hợp, dung dịch trong đời sống hằng ngày.' },
  { grade: 5, subject: 'history', level: 2, slug: 'lich-su-dia-li-5-viet-nam', intro: 'Khám phá vị trí địa lí, lãnh thổ, đặc điểm thiên nhiên và sự đa dạng văn hóa của cộng đồng các dân tộc Việt Nam.' },
  // Grade 6
  { grade: 6, subject: 'math', level: 2, slug: 'toan-6-so-nguyen', intro: 'Khám phá tập hợp số nguyên và phân số. Luyện tập các phép tính cộng, trừ, nhân, chia số nguyên và so sánh phân số.' },
  { grade: 6, subject: 'vietnamese', level: 2, slug: 'ngu-van-6-tu-cau-bien-phap-tu-tu', intro: 'Nhận diện từ đơn, từ phức, ẩn dụ, so sánh và phân tích tác dụng biểu đạt của biện pháp tu từ trong văn bản văn học.' },
  { grade: 6, subject: 'science', level: 2, slug: 'khtn-6-te-bao-va-the-gioi-song', intro: 'Tìm hiểu cấu tạo cơ bản của tế bào — đơn vị cấu trúc và chức năng của sự sống, cùng sự đa dạng của các giới sinh vật.' },
  { grade: 6, subject: 'history', level: 2, slug: 'lich-su-dia-li-6-van-lang-au-lac', intro: 'Ôn lại sự ra đời của nhà nước Văn Lang, Âu Lạc, đời sống vật chất tinh thần cư dân Việt cổ và truyền thống đấu tranh giành tự chủ.' },
  // Grade 7
  { grade: 7, subject: 'science', level: 2, slug: 'khoa-hoc-tu-nhien-7-nguyen-tu', intro: 'Tìm hiểu mô hình nguyên tử, cấu tạo hạt electron, proton và neutron. Rèn luyện tư duy khoa học tự nhiên và cấu trúc chất.' },
  { grade: 7, subject: 'math', level: 2, slug: 'toan-7-phep-tinh-so-huu-ti', intro: 'Thực hành thành thạo cộng, trừ, nhân, chia số hữu tỉ, áp dụng tính chất giao hoán, kết hợp, phân phối để tính nhanh và chính xác.' },
  { grade: 7, subject: 'english', level: 2, slug: 'tieng-anh-7-healthy-living', intro: 'Luyện từ vựng về sức khỏe, thói quen sinh hoạt lành mạnh và cấu trúc câu đơn giản trong chủ điểm Unit 2: Healthy living.' },
  { grade: 7, subject: 'history', level: 2, slug: 'lich-su-dia-li-7-phat-kien-dia-li', intro: 'Tìm hiểu nguyên nhân, hành trình tiêu biểu và hệ quả lịch sử của các cuộc phát kiến địa lí lớn thế kỉ XV–XVI.' },
  // Grade 8
  { grade: 8, subject: 'history', level: 1, slug: 'lich-su-dia-li-8-cach-mang-tu-san', intro: 'Tìm hiểu Cách mạng tư sản Anh và cuộc đấu tranh giành độc lập của 13 thuộc địa Bắc Mỹ, mở đầu thời kì lịch sử thế giới cận đại.' },
  { grade: 8, subject: 'math', level: 2, slug: 'toan-8-da-thuc', intro: 'Nắm vững khái niệm đa thức nhiều biến, thu gọn đa thức, xác định bậc và thực hiện phép cộng, trừ đa thức.' },
  { grade: 8, subject: 'science', level: 2, slug: 'khtn-8-phan-ung-hoa-hoc', intro: 'Phân biệt biến đổi vật lí và biến đổi hóa học, áp dụng định luật bảo toàn khối lượng và lập phương trình hóa học.' },
  { grade: 8, subject: 'english', level: 2, slug: 'tieng-anh-8-life-in-the-countryside', intro: 'Mở rộng vốn từ vựng miêu tả cuộc sống nông thôn và luyện cấu trúc so sánh hơn của trạng từ trong Unit 2: Life in the countryside.' },
  // Grade 9
  { grade: 9, subject: 'technology', level: 1, slug: 'cong-nghe-9-dien-dan-dung', intro: 'Làm quen mạng điện trong nhà, an toàn điện và các thiết bị điện dân dụng, định hướng nghề nghiệp kĩ thuật.' },
  { grade: 9, subject: 'math', level: 2, slug: 'toan-9-bat-dang-thuc-bat-phuong-trinh', intro: 'Luyện tập tính chất của bất đẳng thức và giải bất phương trình bậc nhất một ẩn, nền tảng quan trọng cho kì thi vào lớp 10.' },
  { grade: 9, subject: 'science', level: 2, slug: 'khtn-9-nang-luong-cong-suat-dien', intro: 'Vận dụng công thức tính năng lượng điện, công suất điện và cách sử dụng điện tiết kiệm, an toàn trong gia đình.' },
  { grade: 9, subject: 'english', level: 2, slug: 'tieng-anh-9-city-life', intro: 'Ôn luyện từ vựng chủ đề đô thị, cụm động từ (phrasal verbs) và cấu trúc so sánh kép trong Unit 2: City life.' }
];

const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const adSizeStyle = '<style>.lesson_ad_unit{display:block;width:250px;height:250px}@media(min-width:600px){.lesson_ad_unit{width:468px;height:60px}}@media(min-width:1000px){.lesson_ad_unit{width:728px;height:90px}}</style>';
const nav = `<a class="skip" href="#noi-dung">Đến nội dung</a><header><a class="brand" href="/gioi-thieu.html">✦ Trường học 3D<small>TIỂU HỌC &amp; THCS · LỚP 1–9</small></a><nav aria-label="Điều hướng chính"><a href="/gioi-thieu.html">Giới thiệu</a><a href="/hoc-lieu.html">Học liệu</a><a href="/huong-dan.html">Hướng dẫn</a><a class="button" href="/">Vào trường 3D ↗</a></nav></header>`;

export function page(title, description, body, path, { lessonAds = false, jsonLd = null } = {}) {
  const ldTag = jsonLd ? `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>` : '';
  return `<!doctype html>
<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)} · Trường học 3D Tiểu học &amp; THCS</title><meta name="description" content="${esc(description)}"><link rel="canonical" href="https://www.class.id.vn${path}"><meta property="og:type" content="website"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="https://www.class.id.vn${path}"><link rel="stylesheet" href="/reading.css">${lessonAds ? adSizeStyle : ''}${ldTag}</head><body>${nav}<main id="noi-dung">${body}</main><footer><p>Học liệu luyện tập bổ trợ lớp 1–9 do dự án biên soạn. Mô hình trường 3D mang tính minh họa.</p><a href="/privacy.html">Quyền riêng tư</a> · <a href="/huong-dan.html">Cách sử dụng</a> · <a href="/bien-soan.html">Biên soạn học liệu</a></footer>${lessonAds ? '<script type="module" src="/lesson-ads.js"></script>' : ''}</body></html>\n`;
}

const makeAdSlot = slotPos => `<aside class="lesson-ad" aria-label="Quảng cáo" data-lesson-ad="${slotPos}"><p class="ad-label">Quảng cáo</p><div class="lesson-ad-slot"></div></aside>`;
const root = fileURLToPath(new URL('../public/', import.meta.url));
await mkdir(root + 'hoc-lieu', { recursive: true });
const write = (path, html) => writeFile(root + path, html.replace(/[ \t]+$/gm, ''));

// Older game banks sometimes repeat the exact questions and keys as a passage.
const normal = value => String(value).normalize('NFC').replace(/\s+/g, ' ').trim().replace(/[.]$/, '');
const isCopiedAnswerBank = (text, tasks) => {
  const lines = new Set(text.split(/\r?\n/).map(normal));
  return tasks.some(task => lines.has(normal(`${task.prompt} ${task.answer}`)));
};
const en = text => `<span lang="en">${esc(text)}</span>`;
const renderExercise = task => `<li><p class="question">${task.enPrompt ? en(task.prompt) : esc(task.prompt)}</p>${task.options ? `<p class="options">Lựa chọn: ${task.options.map(task.enOptions ? en : esc).join(' · ')}</p>` : ''}<details><summary>Gợi ý và đáp án</summary><p>${esc(task.hint)}</p><p><strong>Đáp án:</strong> ${task.enAnswer ? en(task.answer) : esc(task.answer)}</p></details></li>`;
const renderNotes = notes => `<section id="bai-giang" class="teaching-notes"><h2>Hiểu bài trước khi luyện</h2><p>${esc(notes.explanation)}</p><div class="worked-example"><h3>Ví dụ có lời giải</h3><p>${esc(notes.example)}</p></div><h3>Chỗ dễ nhầm</h3><p>${esc(notes.misconception)}</p></section>`;

const examBank = [];
for (const item of selections) {
  const { grade, subject, level, slug } = item;
  const info = lessonInfo(grade, subject, level);
  const notes = worksheetNotes(slug);
  const taskEdits = publicV2Tasks[slug] ?? publicTaskEdits[slug];
  const materialDate = publicV2Tasks[slug] ? '2026-12-13' : '2026-12-11';
  const tasks = taskEdits
    ? taskEdits.map(([prompt, answer, hint, language]) => ({ prompt, answer, hint, ...language }))
    : buildCourseLesson(grade, subject, level);
  const uniqueTasks = new Set(tasks.map(t => JSON.stringify([t.prompt, t.options ?? []])));
  if (!info || !notes || ['focus', 'explanation', 'example', 'misconception', 'practice', 'check'].some(key => !notes[key]) || tasks.length !== 10 || uniqueTasks.size !== 10 || tasks.some(t => !t.prompt || t.answer == null || !t.hint)) {
    throw new Error(`Invalid public lesson: ${slug}`);
  }
  const passages = [...new Set(tasks.map(t => t.passage).filter(Boolean))];
  const reading = info.reading?.text ? [info.reading.text] : passages.filter(text => !isCopiedAnswerBank(text, tasks));
  const subName = subjectForGrade(grade, subject).name;
  // Only self-contained prompts are offered in the teacher bank. Difficulty is
  // deliberately tentative (level 1); no inference about official assessment.
  for (const t of tasks) {
    const opts=t.options??[];
    if(info.reading || (t.passage && !['secondary-math','fraction-secondary','secondary-science'].includes(t.skill)) || !t.prompt || t.answer==null || !t.hint ||
       (opts.length && (![3,4].includes(opts.length) || new Set(opts.map(o=>String(o).trim().toLowerCase())).size!==opts.length || !opts.includes(t.answer))))continue;
    // Exclude image-/gesture-dependent tasks and passages that aren't printed.
    if(/hình bên|hình dưới|hình sau|đoạn (văn|đọc|trích)|the picture|in the passage|nghe|bảng sau|sơ đồ/i.test(t.prompt))continue;
    examBank.push({grade,subject:subName,topic:info.title,level:1,type:opts.length?'mcq':'short',prompt:t.prompt,options:opts,answer:opts.length?opts.indexOf(t.answer):String(t.answer),explanation:t.hint,origin:'https://www.class.id.vn/hoc-lieu/'+slug+'.html · Mức 1 gợi ý, cần GV phân loại lại'});
  }

  const related = selections.filter(s => s.slug !== slug && (s.grade === grade || s.subject === subject)).slice(0, 4);

  const firstHalf = tasks.slice(0, 5).map(renderExercise).join('');
  const secondHalf = tasks.slice(5).map(renderExercise).join('');

  const content = `<p class="eyebrow">LỚP ${grade} · ${esc(subName)} · BÀI MẪU</p><h1>${esc(info.title)}</h1><p class="lead">${esc(notes.focus)}</p><p>Trong lộ trình ${esc(course(grade, subject).title)}: bài luyện ${level} · ${esc(info.focus)}. Đây là bài luyện của website, số thứ tự không phải số bài trong sách giáo khoa.</p><p class="lesson-meta">Học liệu cập nhật ngày <time datetime="${materialDate}">${materialDate.split('-').reverse().join('/')}</time> · <a href="/bien-soan.html">Cách biên soạn và phạm vi sử dụng</a></p>
 <nav class="lesson-toc" aria-label="Mục lục bài học"><a href="#bai-giang">Hiểu bài</a><a href="#bai-tap">10 câu tự luyện</a><a href="#thuc-hanh">Vận dụng</a><button type="button" data-print-lesson hidden>In phiếu tự luyện</button></nav>
 <section><h2>Cách học bài này</h2><ol><li>Đọc đề và làm vào vở hoặc trả lời thành tiếng.</li><li>Mở từng mục “Gợi ý và đáp án” để tự kiểm tra, rồi giải thích cách làm.</li><li>Thực hiện phần luyện tập cuối bài cùng người thân khi cần.</li></ol></section>
 ${reading.map(text => `<section class="reading"><h2>${info.reading ? 'Đoạn đọc' : 'Ghi nhớ của chủ đề'}</h2><p class="passage">${subject === 'english' && !info.reading ? en(text) : esc(text)}</p></section>`).join('')}
 ${renderNotes(notes)}
 <section id="bai-tap"><h2>Tự luyện ${tasks.length} câu</h2><p>Đáp án giúp em đối chiếu. Trang đọc này không chấm điểm và không lưu bài làm. Bản in dành chỗ viết và ẩn đáp án để em tự làm trước.</p><ol class="exercises">${firstHalf}</ol>${makeAdSlot('mid')}<ol class="exercises" start="6">${secondHalf}</ol></section>
 ${makeAdSlot('end')}
 <section class="reading" id="thuc-hanh"><h2>Thực hành sau bài học</h2><p>${esc(notes.practice)}</p><h3>Cách tự đối chiếu</h3><p>${esc(notes.check)}</p><p>Người hướng dẫn nghe em giải thích và xem cách làm trước khi chuyển bài. Trang đọc không xác nhận kết quả đánh giá chính khóa.</p></section>
 <section><h2>Bài học liên quan</h2><ul>${related.map(r => `<li><a href="/hoc-lieu/${r.slug}.html">Lớp ${r.grade} · ${esc(subjectForGrade(r.grade, r.subject).name)}: ${esc(lessonInfo(r.grade, r.subject, r.level).title)}</a></li>`).join('')}</ul></section>
 <section><h2>Học tiếp trong trường 3D</h2><p>Vào không gian trường học 3D, ${grade >= 6 ? 'đi ra cổng rẽ sang phải để đến trường THCS hai tầng, gặp Thầy Thái ở cửa lớp' : 'đến cô giáo ở cửa lớp 1A'} và bấm “${grade >= 6 ? 'Chào Thầy Thái' : 'Chào cô'} &amp; vào lớp”. Chọn chỗ ngồi, chọn lớp ${grade}, môn ${esc(subName)} rồi mở lộ trình để tìm bài luyện ${level}.</p><p><a class="button" href="/">Vào trường 3D</a> <a href="/hoc-lieu.html">Xem tất cả ${selections.length} bài mẫu</a></p></section>
 <div class="source-note"><p>Nội dung: bài luyện của dự án kèm hướng dẫn riêng cho trang đọc.${taskEdits ? ' Bộ câu hỏi của trang này được biên tập riêng cho học liệu công khai.' : ''} Học liệu bổ trợ, không phải bản sao sách giáo khoa. <a href="/bien-soan.html">Phạm vi học liệu và cách góp ý</a>.</p>${notes.sources ? `<p>Tài liệu đọc thêm:</p><ul>${notes.sources.map(([label, url]) => `<li><a href="${esc(url)}" rel="external">${esc(label)}</a></li>`).join('')}</ul>` : ''}</div><script type="module" src="/reading-tools.js"></script>`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LearningResource',
    name: `${subName} ${grade}: ${info.title}`,
    description: notes.focus,
    inLanguage: 'vi',
    educationalLevel: `Lớp ${grade}`,
    learningResourceType: 'Practice Exercises',
    teaches: notes.focus,
    isAccessibleForFree: true,
    url: `https://www.class.id.vn/hoc-lieu/${slug}.html`
  };

  await write(
    `hoc-lieu/${slug}.html`,
    page(
      `${subName} ${grade}: ${info.title}`,
      `${notes.focus} Bài mẫu lớp ${grade} có ví dụ, 10 câu tự luyện và phần vận dụng.`,
      content,
      `/hoc-lieu/${slug}.html`,
      { lessonAds: true, jsonLd }
    )
  );
}

const allowedEditorialPaths = ['/hoc-lieu.html', '/huong-dan.html'];

await write('lesson-ads-config.js', `// Generated from the curated lesson selection.
export const allowedLessonPaths=Object.freeze(${JSON.stringify(selections.map(s => `/hoc-lieu/${s.slug}.html`))});
export const allowedEditorialPaths=Object.freeze(${JSON.stringify(allowedEditorialPaths)});
export const adClient='ca-pub-3118526872076971';
export const adSlot='9245322165';
`);

const renderCard = item => {
  const info = lessonInfo(item.grade, item.subject, item.level);
  const subName = subjectForGrade(item.grade, item.subject).name;
  return `<article><p class="eyebrow">LỚP ${item.grade} · ${esc(subName)}</p><h4><a href="/hoc-lieu/${item.slug}.html">${esc(info.title)}</a></h4><p>${esc(worksheetNotes(item.slug).focus)}</p><a href="/hoc-lieu/${item.slug}.html">Đọc bài và tự luyện →</a></article>`;
};
const renderGrade = grade => `<section id="lop-${grade}" class="grade-group"><h3>Lớp ${grade}</h3><div class="cards">${selections.filter(s => s.grade === grade).map(renderCard).join('')}</div></section>`;
const primaryCards = [1, 2, 3, 4, 5].map(renderGrade).join('');
const secondaryCards = [6, 7, 8, 9].map(renderGrade).join('');

await write(
  'hoc-lieu.html',
  page(
    'Học liệu mẫu lớp 1–9',
    `Kho ${selections.length} bài luyện công khai lớp 1–9 với đề bài, ngữ liệu, gợi ý và đáp án. Đọc ngay không cần đăng nhập.`,
    `<p class="eyebrow">ĐỌC VÀ TỰ LUYỆN · LỚP 1 ĐẾN LỚP 9</p><h1>Học một điều nhỏ mỗi ngày.</h1><p class="lead">${selections.length} bài chọn lọc từ học liệu cả 9 khối lớp (Lớp 1 đến Lớp 9) đang dùng trong không gian Trường học 3D Tiểu học &amp; THCS. Em có thể đọc ngay, tự làm rồi mở gợi ý và đáp án để đối chiếu. Một số bộ câu hỏi được biên tập riêng cho trang đọc.</p><p>Không cần tài khoản hay thiết bị chạy đồ họa 3D để đọc các trang này. Phần đọc không lưu điểm; để tiếp tục lộ trình và lưu tiến độ, em vào trường 3D.</p><p><a class="button" href="/de-thi/index.html">Dành cho giáo viên · Tạo đề và ma trận ↗</a></p><nav class="grade-links" aria-label="Chọn khối lớp">${[1,2,3,4,5,6,7,8,9].map(grade => `<a href="#lop-${grade}">Lớp ${grade}</a>`).join('')}</nav><section id="tieu-hoc"><h2>Khối Tiểu học (Lớp 1–5)</h2>${primaryCards}</section>${makeAdSlot('index')}<section id="thcs"><h2>Khối Trung học cơ sở (Lớp 6–9)</h2>${secondaryCards}</section><section><h2>Chọn cách học phù hợp</h2><p>Đọc mẫu đề trước, để học sinh tự làm và giải thích cách làm. Khi gặp chỗ chưa hiểu, quay lại ngữ liệu hoặc gợi ý thay vì chỉ ghi nhớ đáp án. Với bài đọc, người lớn có thể nghe học sinh đọc thành tiếng và kể lại ý chính.</p><p>Mỗi bài có mục tiêu, phần giải thích, ví dụ và một nhiệm vụ vận dụng riêng. Các bài do dự án biên soạn để luyện tập bổ trợ, không phải bản số hóa toàn bộ sách giáo khoa. <a href="/bien-soan.html">Đọc phạm vi và cách biên soạn học liệu</a>. Mức độ phù hợp còn cần giáo viên hoặc người hướng dẫn xem xét theo từng người học.</p><a href="/huong-dan.html">Cách vào lớp, chọn môn và lưu tiến độ →</a></section>`,
    '/hoc-lieu.html',
    { lessonAds: true }
  )
);

await write(
  'gioi-thieu.html',
  page(
    'Giới thiệu không gian học tập',
    'Tìm hiểu trường học 3D, các môn lớp 1–9, cách luyện tập và phạm vi học liệu của dự án.',
    `<p class="eyebrow">KHÁM PHÁ · LUYỆN TẬP · LỚN LÊN</p><h1>Mỗi ngày đến trường là một ngày vui.</h1><p class="lead">Một không gian trường học 3D để học sinh lớp 1–9 vào lớp và luyện tập. Bên cạnh trải nghiệm Tiểu học và THCS trong trường, website có 36 trang học liệu đọc ngay với phần giải thích, ví dụ và câu hỏi tự luyện.</p><p><a class="button" href="/hoc-lieu.html">Đọc học liệu mẫu →</a> <a href="/">Khám phá trường 3D</a></p><section><h2>Hai không gian trường học liên thông</h2><p>Học sinh có thể đi lại tự do trong sân trường tiểu học với xích đu, đu quay, bập bênh, sân khấu; hoặc đi qua cổng sang trường THCS hai tầng bên phải để gặp Thầy Thái và các anh chị lớp 6–9.</p><p>Trong lớp học có 40 chỗ ngồi tiện nghi. Tại chỗ ngồi, học sinh chọn khối lớp 1–9 và môn học yêu thích. Bảng học hiển thị câu hỏi rõ nét với gợi ý sư phạm, giọng đọc tự động và phím tắt trả lời nhanh.</p></section><section><h2>Các môn học theo khối lớp</h2><ul><li><strong>Khối 1–2:</strong> Toán, Tiếng Việt, Tiếng Anh (tự chọn), Tự nhiên &amp; Xã hội, Đạo đức, Âm nhạc, Mĩ thuật, Giáo dục thể chất, Hoạt động trải nghiệm.</li><li><strong>Khối 3:</strong> Thêm Tin học và Công nghệ.</li><li><strong>Khối 4–5:</strong> Tự nhiên &amp; Xã hội chuyển thành Khoa học, Lịch sử &amp; Địa lí.</li><li><strong>Khối 6–9 (THCS):</strong> Đầy đủ 12 môn học THCS: Toán, Ngữ văn, Tiếng Anh, Khoa học tự nhiên, Lịch sử &amp; Địa lí, Tin học, Công nghệ, Giáo dục công dân, Âm nhạc, Mĩ thuật, Giáo dục thể chất, Hoạt động trải nghiệm hướng nghiệp.</li></ul></section><section><h2>Dành cho người hướng dẫn và thầy cô</h2><p>Mỗi trang mẫu tập trung vào một số kĩ năng cụ thể. Hãy xem mục tiêu đầu bài, để học sinh tự làm rồi nghe em giải thích. Dữ liệu bài luyện có sử dụng quy tắc sinh câu hỏi; số lượng câu không thể thay thế việc kiểm tra chất lượng và mức phù hợp của nội dung. <a href="/bien-soan.html">Xem nguồn, cách biên soạn và giới hạn học liệu</a>.</p><p><a href="/hoc-lieu.html">Học liệu mẫu</a> · <a href="/huong-dan.html">Hướng dẫn sử dụng</a> · <a href="/privacy.html">Quyền riêng tư</a></p></section>`,
    '/gioi-thieu.html'
  )
);

await write(
  'huong-dan.html',
  page(
    'Hướng dẫn vào lớp và học bài',
    'Cách di chuyển trong trường 3D, vào lớp, chuyển đổi giữa Tiểu học và THCS, chọn khối lớp 1–9 và môn học.',
    `<p class="eyebrow">CÙNG BẮT ĐẦU</p><h1>Từ sân trường đến bài học.</h1><p class="lead">Đọc các bước dưới đây trước khi vào trường. Nếu chỉ muốn đọc đề, gợi ý và đáp án, em có thể mở học liệu mẫu ngay.</p><section><h2>1. Chọn cách tham gia</h2><p>Đăng nhập tài khoản có sẵn hoặc chọn “Tạo tài khoản”. Để thử trên thiết bị hiện tại, chọn “Trải nghiệm trên máy này”. Hồ sơ trải nghiệm được lưu trong trình duyệt trên thiết bị này, không chuyển sang máy khác. Chế độ tài khoản lưu bài làm trực tuyến; hãy chờ báo “Đã lưu trực tuyến” trước khi đổi thiết bị.</p><p><a href="/hoc-lieu.html">Đọc bài mẫu không cần đăng nhập →</a></p></section><section><h2>2. Di chuyển trong trường</h2><p>Dùng W, A, S, D hoặc phím mũi tên để di chuyển. Em cũng có thể chạm/click vào sân để nhân vật đi đến đó; trên điện thoại có các nút mũi tên cảm ứng.</p><p>Để học Tiểu học (Lớp 1–5): Đến cửa lớp 1A gặp Cô giáo và bấm “Chào cô &amp; vào lớp”.</p><p>Để học THCS (Lớp 6–9): Đi ra cổng trường tiểu học, rẽ sang phải để sang trường THCS hai tầng, gặp Thầy Thái ở cửa lớp và bấm “Chào Thầy Thái &amp; vào lớp”.</p></section><section><h2>3. Chọn chỗ, khối lớp và môn</h2><p>Trong lớp có 40 chỗ ngồi. Bấm một chỗ còn trống để ngồi, rồi chọn khối lớp (1–9) và môn học. Nút “Chọn môn học” mở lại bảng chọn; nút “Đứng dậy” đưa nhân vật ra khỏi chỗ ngồi.</p></section>${makeAdSlot('guide')}<section><h2>4. Làm câu hỏi và nghe đọc</h2><p>Đọc đề trên bảng, bấm vào câu hỏi để trả lời. Với trắc nghiệm, em có thể bấm phím 1, 2, 3, 4 trên bàn phím để chọn nhanh đáp án. Bấm nút “▶ Nghe đọc” để nghe giọng đọc câu hỏi và ngữ liệu.</p><p>Trả lời đúng nhận +1 điểm và xem ghi nhớ sư phạm; trả lời sai nhận gợi ý hữu ích và bị trừ 1 điểm. Làm đủ 10 câu để hoàn thành bài và mở bài tiếp.</p></section><section><h2>5. Lưu tiến độ và bài thực hành</h2><p>Điểm số và bài đã học được tự động đồng bộ. Với các môn Mĩ thuật, em có thể vẽ trực tiếp trên bảng vẽ số; các môn thực hành khác có khung ghi chép nhật ký lên tới 4.000 ký tự.</p><p><a class="button" href="/hoc-lieu.html">Đọc học liệu mẫu</a> <a href="/">Vào trường 3D ↗</a></p></section>`,
    '/huong-dan.html',
    { lessonAds: true }
  )
);

await write('bien-soan.html', page(
  'Cách biên soạn và sử dụng học liệu',
  'Nguồn bài luyện, phần hướng dẫn riêng, giới hạn của đáp án mẫu và cách dùng học liệu cùng người hướng dẫn.',
  `<p class="eyebrow">THÔNG TIN HỌC LIỆU</p><h1>Cách biên soạn và sử dụng học liệu</h1>
  <p class="lead">Các trang đọc giúp người học hiểu cách làm trước khi tự luyện. Mỗi bài có một trọng tâm cụ thể, ví dụ giải thích, chỗ dễ nhầm và nhiệm vụ vận dụng.</p>
  <section><h2>Nội dung đến từ đâu?</h2><p>Website dùng dữ liệu bài luyện của dự án cho các khối lớp 1–9. Một phần câu hỏi được tạo theo quy tắc từ dữ liệu môn học. Phần hướng dẫn trên trang đọc được soạn riêng theo từng chủ đề, không chỉ lặp lại đề và đáp án.</p><p>Hai bộ câu hỏi công khai về chữ ă lớp 1 và đại từ lớp 5 đã được biên tập riêng để thay các câu trùng lặp. Vì vậy chúng có thể khác bộ câu hỏi ở cùng bài trong trường 3D. Những trang có tài liệu đọc thêm ghi liên kết ngay cuối bài để người hướng dẫn đối chiếu.</p></section>
  <section><h2>Một trang mẫu bao quát đến đâu?</h2><p>Tên chủ đề trong lộ trình có thể rộng hơn phần luyện tập của một trang. Hãy đọc dòng mục tiêu ở đầu bài: chẳng hạn bài ôn phân số lớp 5 luyện cả rút gọn và đổi hỗn số, còn bài ôn số lớp 4 tập trung vào chữ số hàng trăm.</p><p>Học liệu dùng để luyện tập bổ trợ. Website không công bố đây là tài liệu đã được Bộ Giáo dục và Đào tạo, nhà xuất bản hoặc giáo viên chuyên môn thẩm định. Không dùng số câu đúng làm kết luận về toàn bộ năng lực của học sinh hoặc mức hoàn thành chương trình.</p></section>
  <section><h2>Dùng đáp án như thế nào?</h2><p>Để người học tự trả lời trước, sau đó mới mở gợi ý và đối chiếu. Câu hỏi toán cần giải thích phép biến đổi; câu đọc hiểu cần chỉ ra căn cứ trong đoạn đọc. Với câu mở, cách diễn đạt khác mẫu vẫn có thể đúng nếu giữ đúng ý.</p><p>Nhiệm vụ vận dụng có cách tự đối chiếu ở cuối bài. Người hướng dẫn cần xem quá trình làm, nhất là bài đọc, viết, quan sát và hoạt động có dụng cụ. Không thực hiện thao tác điện, đun nóng hoặc thử chất lạ để kiểm tra một đáp án trên website.</p></section>
  <section><h2>Học trên giấy hoặc trên thiết bị</h2><p>Nút “In phiếu tự luyện” mở hộp thoại in của trình duyệt. Bản in ẩn đáp án, quảng cáo và các nút điều hướng, đồng thời chừa chỗ viết dưới câu hỏi. Người học có thể quay lại trang để đối chiếu sau khi làm.</p><p>Các trang đọc hoạt động không cần tài khoản hoặc WebGL. Khi tắt JavaScript, nội dung và mục gợi ý vẫn đọc được; chức năng in có thể mở từ menu trình duyệt. Trang đọc không lưu câu trả lời và không gửi bài làm đi.</p></section>
  <section><h2>Khi một câu hỏi chưa rõ</h2><p>Ghi lại đường dẫn bài, số câu, nội dung chưa rõ và cách em hiểu câu hỏi. Người hướng dẫn nên kiểm tra lại bằng ngữ liệu hoặc tài liệu môn học trước khi yêu cầu người học ghi nhớ đáp án. Với thông tin địa lí, số liệu và bản đồ, luôn kiểm tra thời điểm cập nhật của nguồn.</p></section>
  <p class="source-note">Mỗi bài ghi ngày cập nhật phần hướng dẫn. Có thể <a href="/lien-he.html">góp ý học liệu</a> bằng đường dẫn và số câu. <a href="/hoc-lieu.html">Chọn bài theo lớp</a> · <a href="/privacy.html">Dữ liệu và quyền riêng tư</a></p>`,
  '/bien-soan.html'
));

await write('lien-he.html', page(
  'Liên hệ và góp ý học liệu',
  'Cách góp ý bài luyện, báo lỗi hiển thị và tìm hướng dẫn về hồ sơ, tài khoản Class.id.vn.',
  `<p class="eyebrow">THÔNG TIN HỌC LIỆU</p><h1>Liên hệ và góp ý học liệu</h1>
  <p class="lead">Nếu đề bài, gợi ý hoặc đáp án chưa rõ, phụ huynh và giáo viên có thể gửi nhận xét cho dự án.</p>
  <section><h2>Góp ý bài học hoặc báo lỗi hiển thị</h2><p>Ghi đường dẫn trang, số câu hoặc thao tác gặp lỗi, và kết quả em mong đợi. Nếu là lỗi hiển thị, bổ sung loại thiết bị và trình duyệt.</p>
  <p><a class="button" href="https://github.com/nightkid2421/mao-dien-lop-1a/issues" rel="external">Mở trang góp ý trên GitHub ↗</a></p>
  <p>GitHub yêu cầu tài khoản để gửi và nội dung góp ý được đăng công khai. Không gửi tên học sinh, thông tin tài khoản, điểm, ảnh hồ sơ hoặc thông tin nhận dạng. Học sinh có thể nhờ người lớn góp ý thay.</p></section>
  <section><h2>Tài khoản và dữ liệu</h2><p>Đọc <a href="/privacy.html">hướng dẫn quyền riêng tư và xóa tài khoản</a>. Không đăng yêu cầu có thông tin riêng tư lên GitHub.</p></section>
  <p><a href="/bien-soan.html">Xem cách biên soạn và phạm vi học liệu</a>.</p>`,
  '/lien-he.html'
));

const paths = ['/', '/lien-he.html', '/gioi-thieu.html', '/huong-dan.html', '/hoc-lieu.html', '/privacy.html', '/bien-soan.html', ...selections.map(s => `/hoc-lieu/${s.slug}.html`)];
await write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${paths.map(path => `<url><loc>https://www.class.id.vn${path}</loc></url>`).join('')}</urlset>\n`);
console.log(`Generated ${selections.length} public lesson samples, introduction, guide and sitemap.`);

await mkdir(new URL("../public/de-thi/", import.meta.url), {recursive:true});
await write("de-thi/learning-bank.json", JSON.stringify(examBank));
const {writeTopicCatalog}=await import('./build-exam-topics.mjs');
await writeTopicCatalog();
