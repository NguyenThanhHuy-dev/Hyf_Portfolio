(function () {
  // English lives in index.html. This holds the Vietnamese for each data-i18n key.
  var VI = {
    'nav.about': 'Giới thiệu', 'nav.exp': 'Kinh nghiệm', 'nav.skills': 'Kỹ năng', 'nav.work': 'Chuyên môn',
    'nav.projects': 'Dự án', 'nav.freelance': 'Freelance', 'nav.contact': 'Liên hệ',
    'hero.eyebrow': '~/huy — Fullstack Developer',
    'hero.title': 'Xây dựng nền tảng thương mại và ứng dụng khiến người dùng muốn quay lại.',
    'hero.text': 'Tôi là Huy, cử nhân Khoa học máy tính, Trường Đại học Công nghệ, ĐHQG Hà Nội. Tôi phát triển sản phẩm web và di động chỉn chu với Magento 2, Vue.js, React.js, Kotlin, đồng thời ứng dụng AI Agent để tăng cả tốc độ lẫn chất lượng mã nguồn.',
    'hero.cta1': 'Xem GitHub', 'hero.cta2': 'Liên hệ', 'hero.cv': 'Xem CV (PDF)',
    'about.title': 'Phát triển xuyên suốt từ giao diện đến hệ thống.',
    'about.p1': 'Tôi làm Fullstack Developer với Magento 2, Vue.js và React.js, đồng thời phát triển ứng dụng di động bằng Kotlin. Tôi nắm vững tầng dữ liệu, làm việc với MySQL và MongoDB.',
    'about.p2': 'Trọng tâm của tôi là giao diện website cho các dự án E-commerce và Landing Page. Tôi chú trọng tính thẩm mỹ, UX/UI, trải nghiệm nhất quán trên nhiều thiết bị và khả năng vận hành ổn định khi triển khai.',
    'about.p3': 'Tôi dùng công cụ AI Agent để tối ưu công việc CNTT: phân tích yêu cầu, viết và tối ưu mã, tìm và xử lý lỗi, dựng giao diện, tích hợp mô hình AI và Skills để tự động hóa tác vụ phù hợp. Tôi luôn học hỏi công nghệ và phương pháp mới để nâng cao chất lượng và tốc độ triển khai.',
    'skills.title': 'Công nghệ cốt lõi.', 'skills.data': 'Dữ liệu', 'skills.ai': 'AI Agent', 'skills.auto': 'Tự động hóa',
    'work.title': 'Lĩnh vực chuyên môn.',
    'work.1.tag': 'E-commerce & Landing Page',
    'work.1.title': 'Gian hàng biến người xem thành khách hàng',
    'work.1.text': 'Từ danh mục sản phẩm Magento 2 đến landing page tối ưu chuyển đổi, tôi thiết kế giao diện tinh tế, tải nhanh và tự nhiên trên mọi màn hình.',
    'work.2.tag': 'Di động',
    'work.2.title': 'Ứng dụng Android dành cho việc dùng hằng ngày',
    'work.2.text': 'Ứng dụng Kotlin có cấu trúc rõ ràng, tầng dữ liệu đáng tin cậy trên MySQL hoặc MongoDB, giữ trải nghiệm đơn giản cho người dùng.',
    'work.3.tag': 'Quy trình AI',
    'work.3.title': 'AI Agent nhân đôi năng suất',
    'work.3.text': 'Tôi dùng agent và Skills tùy biến để phân tích yêu cầu, viết và rà soát mã, truy vết lỗi, tự động hóa việc lặp lại, giao sản phẩm nhanh hơn mà không hạ chuẩn chất lượng.',
    'projects.title': 'Dự án tiêu biểu.',
    'projects.all': 'Xem tất cả repository trên GitHub →',
    'free.title': 'Dịch vụ ngôn ngữ và nội dung số.',
    'free.1.tag': 'Dịch thuật',
    'free.1.title': 'Bản dịch đọc tự nhiên như bản gốc',
    'free.1.text': 'Dịch game và dịch Việt – Anh cho truyện, phim, tài liệu, trau chuốt để đọc như thể được viết trực tiếp bằng ngôn ngữ đích.',
    'free.2.tag': 'Video & phụ đề',
    'free.2.title': 'Phụ đề nhẹ nhàng, không gây xao nhãng',
    'free.2.text': 'Biên tập video, chỉnh sửa và đồng bộ phụ đề cẩn thận để người xem theo dõi câu chuyện mà không bị gián đoạn.',
    'contact.title': 'Trao đổi về dự án của bạn.',
    'contact.text': 'Mã nguồn và các dự án có trên GitHub. Với công việc fullstack hoặc freelance, vui lòng liên hệ qua email.',
    'skip': 'Tới nội dung chính',
    'exp.title': 'Fullstack Developer, thương mại điện tử.', 'exp.sub': 'Nền tảng Magento 2 tích hợp ERP',
    'exp.1': 'Phát triển tính năng admin và storefront Magento 2 từ đầu đến cuối dưới dạng module độc lập, mở rộng core bằng plugin, observer và theme override.',
    'exp.2': 'Hoàn thiện công cụ admin cho các đội vận hành đơn, chăm sóc khách hàng và logistics: tạo đơn nhanh, xử lý khiếu nại, cảnh báo rủi ro khách hàng, lấy hàng trả tích hợp đơn vị vận chuyển và đăng nhập một lần (SSO).',
    'exp.3': 'Triển khai tính năng storefront: danh sách sản phẩm tách theo màu, điểm loyalty theo biến thể trên trang sản phẩm, nhãn giá, banner theo lịch và block video sản phẩm.',
    'exp.4': 'Tích hợp ERP Odoo (hàng đợi đồng bộ đơn, dữ liệu tồn kho và loyalty), viết unit test, tài liệu quyết định kiến trúc và checklist UAT.',
    'fm.role': 'Fullstack Developer (cộng tác viên)', 'fm.dates': '02/2026 – nay',
    'fm.text': 'Website bán hàng Magento 2.4 đang vận hành thực tế, kết nối ERP Odoo.',
    'fm.1': 'Storefront: danh sách sản phẩm tách theo màu, điểm loyalty, nhãn giá, banner theo lịch và video sản phẩm.',
    'fm.2': 'Công cụ admin cho đơn hàng, khiếu nại, rủi ro khách hàng và đổi trả.',
    'fm.3': 'Tích hợp ERP để đồng bộ đơn, dữ liệu tồn kho và loyalty, kèm unit test cho quy tắc nghiệp vụ.',
    'fm.link': 'Xem format.vn →',
    'ez.role': 'Thực tập sinh Frontend', 'ez.dates': '01 – 05/2026',
    'ez.text': 'Hệ thống quản lý cho chuỗi khách sạn: đặt phòng, dịch vụ, khách hàng và vận hành hằng ngày.',
    'ez.text2': 'Từ một trang quản trị, chuỗi đặt các danh mục dùng chung, còn từng khách sạn tự thiết lập phần của mình: tòa nhà, phòng và hạng phòng, sản phẩm, kênh bán, thuế phí, phương thức thanh toán và phân quyền nhân viên.',
    'ez.1': 'Xây dựng giao diện responsive từ thiết kế Figma bằng Vue.js và Vuetify.',
    'ez.2': 'Quản lý state ứng dụng bằng Vuex và tích hợp RESTful API.',
    'ez.3': 'Phối hợp với đội backend và thiết kế để hoàn thiện tính năng theo yêu cầu nghiệp vụ.',
    'ez.link': 'Xem ezcloud.vn →',
    'dl.alt': 'Trang chủ của website Deadlock Guide',
    'dl.text': 'Trang hướng dẫn không chính thức, song ngữ Anh – Việt, cho game Deadlock của Valve: tướng, trang bị, bản đồ, tier list, bản cập nhật và tra cứu người chơi. GitHub Actions cập nhật dữ liệu game mỗi ngày.',
    'dl.note': 'Làm với sự hỗ trợ của AI. Nội dung hướng dẫn chủ yếu phỏng theo Deadlock Wiki, dữ liệu game lấy từ deadlock-api.com.',
    'dl.live': 'Mở trang', 'dl.code': 'Mã nguồn',
    'repo.JobTrackerFE': 'Giao diện của ứng dụng theo dõi tiến trình ứng tuyển.',
    'repo.JobTrackBE': 'Back end Java vận hành ứng dụng theo dõi việc làm.',
    'repo.EisenhowerMobileApp': 'Ứng dụng Android bằng Kotlin xây dựng theo ma trận Eisenhower.',
    'repo.Workout-Tracker': 'Ứng dụng theo dõi luyện tập viết bằng Python.',
    'repo.CVRP_PedroClone': 'Bộ giải bài toán định tuyến xe có giới hạn tải trọng (CVRP).',
    'repo.Cloud_sneaker': 'Giao diện web cho cửa hàng giày sneaker.',
    'repo.TracieGame': 'Dự án game phát triển trên engine Godot.'
  };

  // One entry per translated text, alt or href, with both languages.
  var items = [];
  function add(node, prop, attr, vi) {
    var en = prop ? node[prop] : node.getAttribute(attr);
    items.push(function (lang) {
      var v = lang === 'vi' && vi ? vi : en;
      if (prop) node[prop] = v; else node.setAttribute(attr, v);
    });
  }
  document.querySelectorAll('[data-i18n]').forEach(function (n) { add(n, 'textContent', '', VI[n.dataset.i18n]); });
  document.querySelectorAll('[data-i18n-alt]').forEach(function (n) { add(n, '', 'alt', VI[n.dataset.i18nAlt]); });
  document.querySelectorAll('[data-href-vi]').forEach(function (n) { add(n, '', 'href', n.dataset.hrefVi); });

  var buttons = document.querySelectorAll('.lang button');

  function apply(lang) {
    document.documentElement.lang = lang;
    document.title = lang === 'vi' ? 'Huy – Lập trình viên Fullstack' : 'Huy – Fullstack Developer';
    items.forEach(function (set) { set(lang); });
    buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.lang === lang)); });
    try { localStorage.setItem('lang', lang); } catch (e) {}
  }

  buttons.forEach(function (b) {
    b.addEventListener('click', function () { apply(b.dataset.lang); });
  });

  var saved = 'en';
  try { saved = localStorage.getItem('lang') === 'vi' ? 'vi' : 'en'; } catch (e) {}
  if (saved === 'vi') apply(saved);
})();
