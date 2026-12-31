// Public topic suggestions from the project's own course titles; no student records.
// Objectives are editable drafting suggestions, not certified curriculum standards.
import {writeFile,mkdir} from 'node:fs/promises';
import {course,subjectsForGrade} from '../src/curriculum/index.js';
const normalize=s=>String(s).normalize('NFC').trim().replace(/\s+/g,' ').toLocaleLowerCase('vi');
const source='Học liệu nội bộ Class.id.vn (lớp 1–9; chủ đề gợi ý, không phải phạm vi kiểm tra chính thức)';
const tinSource='Chương trình môn Tin học 2018, phần THPT (tr. 40–55); đối chiếu với kế hoạch dạy học và định hướng của trường.';
const tinUrl='https://thcsandong.haiphong.edu.vn/van-ban-bo-gddt/chuong-trinh-giao-duc-pho-thong-mon-tin-hoc-ban-hanh-kem-theo-thong-tu-so-32201/vbct/20343/91441';
export function makeTopicCatalog(){
 const entries={};
 for(let g=1;g<=9;g++)for(const [id,subject] of Object.entries(subjectsForGrade(g))){
  const seen=new Set(),topics=[];
  for(const lesson of course(g,id)?.lessons||[]){
   const t=String(lesson.title||'').trim().replace(/\s+/g,' ');
   if(!t||t.length>160||t.includes('|')||seen.has(normalize(t)))continue;
   seen.add(normalize(t));topics.push(t);
  }
  if(!topics.length)continue;
  (entries[g]??={})[subject.name]={source,topics};
 }
 // More specific authored objectives for the frequently tested introductory units.
 const specifics={
  1:{'Toán':{'Cộng trong phạm vi 10':'Gộp hai nhóm đồ vật, viết phép cộng và tính đúng tổng trong phạm vi 10.','Trừ trong phạm vi 10':'Bớt số lượng, viết phép trừ và tìm đúng số còn lại trong phạm vi 10.','Cộng trong phạm vi 20':'Thực hiện phép cộng trong phạm vi 20 và giải thích bằng hình ảnh hoặc cách đếm.'}},
  3:{'Tin học':{'Thông tin và thiết bị':'Nhận biết thông tin, lựa chọn quyết định từ thông tin và nêu chức năng bộ phận máy tính.','Chuột, bàn phím và gõ chữ':'Nhận diện thao tác chuột, gõ kí tự và sử dụng thiết bị đúng cách.','Internet và an toàn thông tin':'Nhận biết công dụng Internet, phân biệt thông tin an toàn và tình huống cần nhờ người lớn.'}},
  5:{'Toán':{'Ôn tập số tự nhiên và phép tính':'Đọc, viết, so sánh số tự nhiên; tính và kiểm tra kết quả phép tính.','Ôn phân số và hỗn số':'Rút gọn, quy đồng, so sánh phân số; đổi hỗn số trong tình huống phù hợp.','Tính với phân số':'Thực hiện phép tính với phân số và giải bài toán có lời văn.'}},
  6:{'Toán':{'Tập hợp và tính với số tự nhiên':'Mô tả tập hợp, thực hiện đúng thứ tự phép tính và vận dụng dấu hiệu chia hết.','Số nguyên và phân số':'Nhận biết số nguyên, số đối, so sánh và tính với phân số.','Hình học trực quan, dữ liệu và xác suất':'Nhận biết hình và đại lượng, đọc dữ liệu và giải thích xác suất thực nghiệm.'}},
  8:{'Khoa học tự nhiên':{'Biến đổi vật lí và biến đổi hóa học':'Phân biệt biến đổi vật lí và biến đổi hóa học dựa trên dấu hiệu tạo chất mới.','Phản ứng hóa học và phương trình':'Mô tả chất tham gia, sản phẩm; áp dụng bảo toàn khối lượng và cân bằng phương trình.','Mol và tỉ khối chất khí':'Tính lượng chất, khối lượng mol và tỉ khối chất khí trong bài tập đơn giản.'}},
  9:{'Tiếng Anh':{'Unit 1: Local community':'Dùng từ vựng địa điểm, dịch vụ và người hỗ trợ cộng đồng; đọc hiểu và trao đổi thông tin.','Unit 2: City life':'Dùng từ vựng về đô thị, giao thông; so sánh trải nghiệm và hiểu thông tin trong bài đọc.','Unit 3: Healthy living':'Dùng từ vựng về thói quen lành mạnh, đưa lời khuyên và mô tả sinh hoạt.'}}
 };
 for(const [g,subjects] of Object.entries(specifics))for(const [name,objectives] of Object.entries(subjects))if(entries[g]?.[name]){
  if(Object.keys(objectives).some(t=>!entries[g][name].topics.includes(t)))throw Error('Kiểm tra chủ đề '+g+' '+name);
  entries[g][name].objectives=objectives;
 }
 // Only common THPT Tin học strands verified against the Ministry curriculum
 // published by the school. These titles/objectives are our paraphrased suggestions.
 const senior={
  10:[['Dữ liệu và thông tin số','Phân biệt dữ liệu với thông tin; đổi đơn vị lưu trữ và giải thích vai trò của xử lí số.'],['Thiết bị số trong đời sống','Nhận diện thiết bị thông minh, nêu cách sử dụng tệp và chức năng cơ bản.'],['Internet và sử dụng an toàn','Giải thích lợi ích, rủi ro và cách sử dụng dịch vụ mạng có trách nhiệm.'],['Lập trình cơ bản','Đọc, giải thích và viết chương trình đơn giản để xử lí một bài toán.'],['Trách nhiệm khi sử dụng tài nguyên số','Nhận diện tình huống liên quan đến quyền tác giả và lựa chọn cách ứng xử phù hợp.']],
  11:[['Hệ điều hành và phần mềm','Phân biệt nhiệm vụ của hệ điều hành và ứng dụng; giải thích tình huống sử dụng.'],['Thông tin trên mạng','Tìm kiếm, chọn lọc, trao đổi và lưu trữ thông tin số phù hợp.'],['Cơ sở dữ liệu','Mô tả bảng, dữ liệu và quan hệ; giải thích lợi ích của quản lí dữ liệu.'],['An toàn, văn hoá số','Nhận diện rủi ro khi tương tác trực tuyến và lựa chọn cách xử lí có trách nhiệm.'],['Hướng nghiệp quản trị dữ liệu','Mô tả nhiệm vụ, kĩ năng và vai trò của công việc quản trị dữ liệu.']],
  12:[['Trí tuệ nhân tạo trong đời sống','Giải thích khái niệm AI ở mức cơ bản, nhận diện ứng dụng và thảo luận giới hạn.'],['Thiết bị và giao thức kết nối mạng','Nêu chức năng của thiết bị mạng và vai trò của giao thức; phân biệt các trường hợp sử dụng.'],['Trang web với HTML','Nhận biết cấu trúc tài liệu HTML, tạo nội dung, liên kết, danh sách và bảng đơn giản.'],['Giao tiếp có trách nhiệm trên Internet','Phân tích tình huống giao tiếp trực tuyến và đề xuất cách ứng xử tôn trọng người khác.'],['Nghề nghiệp trong lĩnh vực tin học','Tìm hiểu nhiệm vụ và kĩ năng của các nghề dịch vụ, quản trị và ứng dụng tin học.']]
 };
 for(const [g,data] of Object.entries(senior))(entries[g]??={})['Tin học']={source:tinSource,url:tinUrl,topics:data.map(x=>x[0]),objectives:Object.fromEntries(data)};
 // Additional high-school Mathematics content selected from the Ministry's
 // grade-specific compulsory topic tables, not elective specialist modules.
 const math={
  10:[['Mệnh đề toán học và tập hợp','Xác định mệnh đề, phủ định và quan hệ giữa các tập hợp; biểu diễn bằng kí hiệu phù hợp.'],['Bất phương trình tuyến tính hai ẩn','Xác định và biểu diễn miền nghiệm của bất phương trình hoặc hệ; vận dụng vào bài toán giới hạn.'],['Hàm bậc hai và đồ thị parabol','Lập bảng giá trị, xác định đỉnh, chiều biến thiên và giải bài tập bằng đồ thị.'],['Vectơ và hệ thức trong tam giác','Tính toán với vectơ; dùng các hệ thức lượng để giải bài toán hình học.'],['Phương pháp tọa độ trong mặt phẳng','Sử dụng tọa độ, phương trình đường thẳng và đường tròn trong bài tập hình học.'],['Thống kê, quy tắc đếm và xác suất','Đọc số liệu, sử dụng số đặc trưng và tính xác suất của phép thử đơn giản.']],
  11:[['Lượng giác và phương trình','Nhận diện đồ thị lượng giác, sử dụng công thức và giải phương trình lượng giác cơ bản.'],['Dãy số và các cấp số','Xác định quy luật dãy, số hạng và tổng của cấp số cộng hoặc cấp số nhân.'],['Giới hạn và tính liên tục','Tính giới hạn đơn giản của dãy số, hàm số; nhận biết tính liên tục trong tình huống phù hợp.'],['Lũy thừa, mũ và lôgarit','Sử dụng quy tắc tính, nhận dạng đồ thị và giải phương trình hoặc bất phương trình cơ bản.'],['Đạo hàm và ý nghĩa','Tính đạo hàm, liên hệ với tiếp tuyến và tốc độ thay đổi trong bài toán.'],['Hình học trong không gian','Nhận biết và lập luận về quan hệ song song, vuông góc và khoảng cách giữa các hình.'],['Thống kê và xác suất của biến cố','Phân tích bảng số liệu, nhận diện biến cố độc lập và sử dụng quy tắc tính xác suất.']],
  12:[['Khảo sát hàm số bằng đạo hàm','Dựa vào dấu đạo hàm để xét tăng giảm, xác định cực trị và phác họa đồ thị; vận dụng tối ưu.'],['Nguyên hàm, tích phân và ứng dụng','Tìm nguyên hàm cơ bản, tính tích phân và vận dụng tính diện tích, thể tích trong bài toán phù hợp.'],['Vectơ và tọa độ không gian','Sử dụng tọa độ điểm, vectơ và phương trình hình học để giải bài toán không gian.'],['Thống kê số liệu ghép nhóm','Tính và diễn giải số đặc trưng về độ phân tán của bảng số liệu ghép nhóm.'],['Xác suất có điều kiện','Tính xác suất khi biết một biến cố xảy ra, vận dụng sơ đồ cây và công thức Bayes ở tình huống đơn giản.']]
 };
 const mathUrl='https://admintruong.haiphong.shieldix.app/data/haiphong/thcsandong/2023_5/31/3-cttoan_315202321.pdf';
 for(const [g,data] of Object.entries(math))entries[g]['Toán']={source:'Chương trình môn Toán 2018, nội dung theo lớp THPT (tr. 79–113); đề mục gợi ý, đối chiếu kế hoạch dạy học thực tế.',url:mathUrl,topics:data.map(x=>x[0]),objectives:Object.fromEntries(data)};
 return entries;
}
export async function writeTopicCatalog(){
 const root=new URL('../public/de-thi/',import.meta.url);await mkdir(root,{recursive:true});
 const catalog=makeTopicCatalog();
 await writeFile(new URL('topic-catalog.mjs',root),'// GENERATED from scripts/build-exam-topics.mjs.\nexport const topicCatalog='+JSON.stringify(catalog)+';\n');
 return catalog;
}
if(process.argv[1]&&new URL('file://'+process.argv[1]).href===import.meta.url)await writeTopicCatalog();
