const github = 'https://github.com/NguyenThanhHuy-dev';

export const links = {
  github,
  email: 'gtp110099@gmail.com',
  deadlock: 'https://deadlock.nguyenthanhhuy.online',
  dayline: 'https://nguyenthanhhuy-dev.github.io/dayline/',
};

export const en = {
  title: 'Nguyễn Thành Huy, fullstack developer',
  description: 'Online stores, web apps and Android apps by Nguyễn Thành Huy, a fullstack developer working with Magento 2, Vue, React and Kotlin.',
  skip: 'Skip to content',
  navLabel: 'Page sections',
  toTop: 'Back to top',
  nav: { work: 'Work', projects: 'Projects', about: 'About', contact: 'Contact' },
  otherLang: 'Tiếng Việt',
  hero: {
    title: 'Nguyễn\u00a0Thành\u00a0Huy builds online stores, web apps and Android apps.',
    text: 'I am a fullstack developer. My main work is Format, a Magento 2 fashion store. The screens below are things I made on my own.',
    email: 'Email me',
    resume: 'Resume (PDF)',
    resumeFile: 'resume/Huy_Resume_EN.pdf',
    strip: 'Screens from my projects',
  },
  work: {
    title: 'Work',
    jobs: [
      {
        name: 'Format', role: 'Fullstack developer, collaborator', dates: 'February 2026 to now',
        url: 'https://format.vn/', link: 'Visit format.vn',
        intro: 'A Magento 2.4 store in production, connected to the Odoo ERP. I build features from database to screen as separate modules, without touching Magento core.',
        parts: [
          ['For shoppers', 'Product listings split by color, loyalty points that follow the chosen variant, price labels, scheduled banners and product videos.'],
          ['For staff', 'Quick order creation, complaint handling, customer risk warnings, return pickup with the carrier, and single sign-on.'],
          ['Behind the scenes', 'Order sync with the ERP through a queue, stock and loyalty data, and unit tests for the business rules.'],
        ],
        stack: 'PHP, MySQL, Knockout, Redis, Docker',
      },
      {
        name: 'ezCloud', role: 'Frontend developer intern', dates: 'January to May 2026',
        url: 'https://ezcloud.vn/', link: 'Visit ezcloud.vn',
        intro: 'A management system for hotel chains. The chain manages shared lists in one admin portal, and each hotel sets up its own rooms, products, sales channels, taxes and staff permissions.',
        parts: [
          ['What I did', 'Built responsive screens from Figma designs, managed state with Vuex, connected REST APIs, and worked with the back-end and design teams.'],
        ],
        stack: 'Vue, Vuetify, Vuex',
      },
    ],
  },
  projects: {
    title: 'Projects',
    code: 'Source code',
    deadlock: {
      text: 'A companion site for Valve’s game Deadlock, in English and Vietnamese: hero builds, counters, a tier list, an interactive map and a player tracker. It refreshes its own data every day.',
      note: 'Unofficial, built with AI assistance. Guides are adapted mainly from the Deadlock Wiki, and match data comes from deadlock-api.com.',
      stack: 'Astro, GitHub Actions, Cloudflare Pages',
      open: 'Open Deadlock Guide',
      alt: 'Deadlock Guide home page with search, the latest patch and the hero with the highest win rate',
      altPhone: 'The interactive map on a phone',
      altHero: 'Deadlock Guide, page of the hero Abrams', altTiers: 'Deadlock Guide, tier list on a phone',
    },
    adhd: {
      text: 'A focus app for people with ADHD: a Pomodoro timer, a priority matrix, streaks and small rewards. The server checks everything that earns points, so nobody can cheat by editing the browser.',
      stack: 'React, TypeScript, Fastify, PostgreSQL',
      alt: 'ADHD Focus dashboard with a nine day streak and charts of daily focus time',
      altTimer: 'ADHD Focus, Pomodoro timer',
    },
    dayline: {
      text: 'Paste a plain text schedule and see your day as a timeline. Share it as a link or save it as a picture. No account and no server.',
      stack: 'JavaScript, no framework',
      open: 'Open dayline',
      alt: 'dayline with the schedule text on the left and the timeline on the right',
    },
    eisenhower: {
      text: 'An Android to-do app that sorts tasks into four boxes by urgency and importance. It works offline, brings reminders back after a restart, and follows the phone’s light or dark theme.',
      stack: 'Kotlin, Jetpack Compose, Room',
      alt: 'Eisenhower To-Do home screen with four boxes of tasks',
      altAdd: 'Eisenhower To-Do, adding a task and choosing its box', altDark: 'Eisenhower To-Do in dark theme',
    },
    more: 'Smaller things',
    small: [
      { name: 'JobTracker', text: 'Keeps track of job applications. React front end, Spring Boot and PostgreSQL back end.', links: [['Front end', `${github}/JobTrackerFE`], ['Back end', `${github}/JobTrackBE`]] },
      { name: 'Tracie', text: 'A small game made with the Godot engine, still in progress.', links: [['Source code', `${github}/TracieGame`]] },
    ],
    all: 'See all repositories on GitHub',
  },
  about: {
    title: 'About',
    alt: 'Portrait of Huy',
    text: [
      'I have a degree in Computer Science from the University of Engineering and Technology, Vietnam National University, Hanoi. I like interface work most: how a page looks, how it behaves on each device, and whether it still holds up after launch.',
      'I use AI agents and my own custom Skills to analyze requirements, write and review code, and trace bugs.',
    ],
    toolsTitle: 'What I work with',
    tools: [
      ['Web', 'Magento 2, Vue, React, Astro, HTML and CSS'],
      ['Mobile', 'Kotlin, Jetpack Compose'],
      ['Data', 'MySQL, PostgreSQL, MongoDB'],
    ],
    freelanceTitle: 'Also available for',
    freelance: [
      ['Translation', 'Games, novels, films and documents, between Vietnamese and English.'],
      ['Video and subtitles', 'Editing, subtitle writing and timing.'],
    ],
  },
  contact: { title: 'Have a project in mind?', text: 'Write to me about fullstack or freelance work.' },
};

export const vi = {
  title: 'Nguyễn Thành Huy, lập trình viên fullstack',
  description: 'Website bán hàng, ứng dụng web và ứng dụng Android của Nguyễn Thành Huy, lập trình viên fullstack làm việc với Magento 2, Vue, React và Kotlin.',
  skip: 'Tới nội dung chính',
  navLabel: 'Các phần của trang',
  toTop: 'Lên đầu trang',
  nav: { work: 'Công việc', projects: 'Dự án', about: 'Giới thiệu', contact: 'Liên hệ' },
  otherLang: 'English',
  hero: {
    title: 'Nguyễn\u00a0Thành\u00a0Huy làm website bán\u00a0hàng, ứng\u00a0dụng\u00a0web và ứng\u00a0dụng Android.',
    text: 'Tôi là lập trình viên fullstack. Công việc chính của tôi là Format, một website thời trang chạy Magento 2. Các màn hình bên dưới là những sản phẩm tôi tự làm.',
    email: 'Gửi email',
    resume: 'Xem CV (PDF)',
    resumeFile: 'resume/Huy_Resume_VI.pdf',
    strip: 'Màn hình từ các dự án của tôi',
  },
  work: {
    title: 'Công việc',
    jobs: [
      {
        name: 'Format', role: 'Lập trình viên fullstack, cộng tác viên', dates: 'Tháng 2/2026 đến nay',
        url: 'https://format.vn/', link: 'Xem format.vn',
        intro: 'Website bán hàng Magento 2.4 đang vận hành thực tế, kết nối ERP Odoo. Tôi làm tính năng từ cơ sở dữ liệu đến giao diện dưới dạng module riêng, không sửa core Magento.',
        parts: [
          ['Cho người mua', 'Danh sách sản phẩm tách theo màu, điểm loyalty theo đúng biến thể đang chọn, nhãn giá, banner theo lịch và video sản phẩm.'],
          ['Cho nhân viên', 'Tạo đơn nhanh, xử lý khiếu nại, cảnh báo rủi ro khách hàng, lấy hàng trả qua đơn vị vận chuyển và đăng nhập một lần.'],
          ['Phía sau hệ thống', 'Đồng bộ đơn với ERP qua hàng đợi, dữ liệu tồn kho và loyalty, unit test cho quy tắc nghiệp vụ.'],
        ],
        stack: 'PHP, MySQL, Knockout, Redis, Docker',
      },
      {
        name: 'ezCloud', role: 'Thực tập sinh frontend', dates: 'Tháng 1 đến tháng 5/2026',
        url: 'https://ezcloud.vn/', link: 'Xem ezcloud.vn',
        intro: 'Hệ thống quản lý cho chuỗi khách sạn. Chuỗi quản lý danh mục dùng chung trên một trang quản trị, còn từng khách sạn tự thiết lập phòng, sản phẩm, kênh bán, thuế và phân quyền nhân viên.',
        parts: [
          ['Phần tôi làm', 'Dựng giao diện responsive từ thiết kế Figma, quản lý state bằng Vuex, kết nối REST API, phối hợp với đội backend và thiết kế.'],
        ],
        stack: 'Vue, Vuetify, Vuex',
      },
    ],
  },
  projects: {
    title: 'Dự án',
    code: 'Mã nguồn',
    deadlock: {
      text: 'Trang tra cứu song ngữ Anh và Việt cho game Deadlock của Valve: cách lên đồ, khắc chế, tier list, bản đồ tương tác và tra cứu người chơi. Dữ liệu tự cập nhật mỗi ngày.',
      note: 'Trang không chính thức, làm với sự hỗ trợ của AI. Bài hướng dẫn chủ yếu phỏng theo Deadlock Wiki, dữ liệu trận đấu lấy từ deadlock-api.com.',
      stack: 'Astro, GitHub Actions, Cloudflare Pages',
      open: 'Mở Deadlock Guide',
      alt: 'Trang chủ Deadlock Guide với ô tìm kiếm, bản cập nhật mới nhất và tướng có tỉ lệ thắng cao nhất',
      altPhone: 'Bản đồ tương tác trên điện thoại',
      altHero: 'Deadlock Guide, trang tướng Abrams', altTiers: 'Deadlock Guide, tier list trên điện thoại',
    },
    adhd: {
      text: 'Ứng dụng giúp người ADHD tập trung: đồng hồ Pomodoro, ma trận ưu tiên, chuỗi ngày và phần thưởng nhỏ. Mọi thứ được cộng điểm đều do máy chủ kiểm tra, nên không thể gian lận bằng cách sửa trình duyệt.',
      stack: 'React, TypeScript, Fastify, PostgreSQL',
      alt: 'Trang tổng quan ADHD Focus với chuỗi chín ngày và biểu đồ thời gian tập trung',
      altTimer: 'ADHD Focus, đồng hồ Pomodoro',
    },
    dayline: {
      text: 'Dán thời gian biểu dạng chữ, xem cả ngày dưới dạng dòng thời gian. Chia sẻ bằng liên kết hoặc lưu thành ảnh. Không cần tài khoản, không có máy chủ.',
      stack: 'JavaScript, không framework',
      open: 'Mở dayline',
      alt: 'dayline với phần chữ bên trái và dòng thời gian bên phải',
    },
    eisenhower: {
      text: 'Ứng dụng Android xếp việc vào bốn ô theo mức khẩn cấp và quan trọng. Chạy offline, giữ lời nhắc sau khi khởi động lại máy, đổi giao diện sáng tối theo điện thoại.',
      stack: 'Kotlin, Jetpack Compose, Room',
      alt: 'Màn hình chính Eisenhower To-Do với bốn ô công việc',
      altAdd: 'Eisenhower To-Do, thêm việc và chọn ô', altDark: 'Eisenhower To-Do ở giao diện tối',
    },
    more: 'Dự án nhỏ hơn',
    small: [
      { name: 'JobTracker', text: 'Theo dõi các đơn ứng tuyển. Giao diện React, back end Spring Boot và PostgreSQL.', links: [['Giao diện', `${github}/JobTrackerFE`], ['Back end', `${github}/JobTrackBE`]] },
      { name: 'Tracie', text: 'Game nhỏ làm bằng engine Godot, đang phát triển.', links: [['Mã nguồn', `${github}/TracieGame`]] },
    ],
    all: 'Xem tất cả repository trên GitHub',
  },
  about: {
    title: 'Giới thiệu',
    alt: 'Ảnh chân dung Huy',
    text: [
      'Tôi tốt nghiệp ngành Khoa học máy tính, Trường Đại học Công nghệ, Đại học Quốc gia Hà Nội. Tôi thích nhất phần giao diện: trang trông thế nào, chạy ra sao trên từng thiết bị và có còn ổn định sau khi ra mắt không.',
      'Tôi dùng AI agent và các Skills tự viết để phân tích yêu cầu, viết và rà soát mã, truy vết lỗi.',
    ],
    toolsTitle: 'Công nghệ tôi dùng',
    tools: [
      ['Web', 'Magento 2, Vue, React, Astro, HTML và CSS'],
      ['Di động', 'Kotlin, Jetpack Compose'],
      ['Dữ liệu', 'MySQL, PostgreSQL, MongoDB'],
    ],
    freelanceTitle: 'Tôi cũng nhận',
    freelance: [
      ['Dịch thuật', 'Game, truyện, phim và tài liệu, giữa tiếng Việt và tiếng Anh.'],
      ['Video và phụ đề', 'Biên tập video, viết và canh thời gian phụ đề.'],
    ],
  },
  contact: { title: 'Bạn đang có dự án?', text: 'Hãy viết cho tôi về công việc fullstack hoặc freelance.' },
};
