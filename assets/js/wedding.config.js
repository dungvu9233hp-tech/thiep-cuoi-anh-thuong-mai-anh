/* ==========================================================================
   THÔNG TIN THIỆP CƯỚI — chỉ cần sửa file này
   ========================================================================== */
window.WEDDING = {
  // Mẫu thiệp: 'maudon' (Mẫu đơn) | 'lan' (Lan hồ điệp) | 'moclan' (Mộc lan) | 'tra' (Hoa trà trắng)
  //           | 'lyhong' (Ly hồng Sorbonne) | 'lykep' (Ly kép trắng) | 'rum' (Hoa rum trắng)
  //           hoặc mẫu cũ 'sen' (Hồ sen) | 'la' (Vườn xanh) | 'phuong' (Song phượng).
  // Để trống '' khi còn đang chọn: trang chủ hiện màn hình chọn mẫu và thiệp có nút "Đổi mẫu".
  // Khi đã chốt, điền tên mẫu vào đây: trang chủ mở thẳng thiệp, nút "Đổi mẫu" tự ẩn.
  concept: '',

  // Tự cuộn khi khách không thao tác
  autoScroll: {
    enabled: true,        // false để tắt hẳn
    idleSeconds: 5,       // rảnh tay bao lâu thì bắt đầu cuộn
    speed: 0              // px/giây; 0 = tự tính theo chiều cao màn hình (khoảng 30–56)
  },

  groom: {
    short: 'Anh Thương',
    full: 'Lê Dương Anh Thương',
    father: 'Hồ Văn An',
    mother: 'Hồ Mỹ Linh',
    // Tài khoản mừng cưới (mã QR tạo tự động qua VietQR)
    // bankBin: mã BIN ngân hàng — xem danh sách tại https://api.vietqr.io/v2/banks
    bank: { name: 'Vietcombank', bankBin: '970436', account: '0123456789', holder: 'LE DUONG ANH THUONG' }
  },
  bride: {
    short: 'Mai Anh',
    full: 'Lê Dương Mai Anh',
    father: 'Đặng Quốc Đạt',
    mother: 'Đặng Quỳnh Anh',
    bank: { name: 'Techcombank', bankBin: '970407', account: '19031234567890', holder: 'LE DUONG MAI ANH' }
  },

  event: {
    // Giờ Việt Nam (+07:00)
    datetime: '2027-01-04T17:30:00+07:00',
    durationHours: 4,
    weekday: 'Thứ Hai',
    lunar: 'Tức ngày 27 tháng 11 năm Bính Ngọ',
    welcome: '16:30',   // đón khách
    banquet: '19:00',   // khai tiệc
    venue: {
      name: 'Sen Vang Palace',
      region: 'Phú Thọ',
      address: '1809 Hùng Vương, Việt Trì, Phú Thọ',
      mapQuery: 'Sen Vang Palace, 1809 Hùng Vương, Việt Trì, Phú Thọ'
    }
  },

  // Ảnh: đặt file vào public/assets/img/album/ rồi sửa đường dẫn bên dưới.
  // Khuyến nghị ảnh dọc tỉ lệ 3:4, rộng ~1200px, nén JPG/WebP < 400KB.
  heroPhoto: 'assets/img/album/01.svg',
  album: [
    { src: 'assets/img/album/01.svg', caption: 'Ngày chung đôi' },
    { src: 'assets/img/album/02.svg', caption: 'Nụ cười của em' },
    { src: 'assets/img/album/03.svg', caption: 'Bên nhau' },
    { src: 'assets/img/album/04.svg', caption: 'Hỷ sự' },
    { src: 'assets/img/album/05.svg', caption: 'Lời hẹn ước' },
    { src: 'assets/img/album/06.svg', caption: 'Trăm năm' },
    { src: 'assets/img/album/07.svg', caption: 'Song hỷ' },
    { src: 'assets/img/album/08.svg', caption: 'Tay trong tay' },
    { src: 'assets/img/album/09.svg', caption: 'Mãi mãi' }
  ],

  // icon: altar | car | home | guests | rings | cheers | cake | feast | toast | moon
  timeline: [
    { time: '13:30', title: 'Lễ gia tiên tại nhà gái', icon: 'altar' },
    { time: '15:00', title: 'Đón dâu', icon: 'car' },
    { time: '16:30', title: 'Lễ gia tiên tại nhà trai', icon: 'home' },
    { time: '17:30', title: 'Đón khách', icon: 'guests' },
    { time: '18:00', title: 'Nghi thức thành hôn', icon: 'rings' },
    { time: '18:30', title: 'Rót rượu giao bôi và cắt bánh', icon: 'cake' },
    { time: '19:00', title: 'Khai tiệc', icon: 'feast' },
    { time: '20:00', title: 'Cô dâu chú rể chúc mừng từng bàn', icon: 'toast' },
    { time: '21:30', title: 'Kết thúc tiệc', icon: 'moon' }
  ],

  wishSuggestions: [
    { label: 'Trăm năm hạnh phúc', text: 'Chúc hai bạn trăm năm hạnh phúc, đầu bạc răng long, mãi yêu thương nhau như ngày đầu.' },
    { label: 'Sớm sinh quý tử', text: 'Chúc mừng hạnh phúc hai bạn! Mong tổ ấm nhỏ luôn đầy tiếng cười và sớm đón thiên thần nhỏ nhé.' },
    { label: 'Vạn sự như ý', text: 'Mừng ngày vui của hai bạn — chúc vạn sự như ý, phúc lộc đầy nhà, bách niên giai lão.' },
    { label: 'Xứng đôi vừa lứa', text: 'Thật xứng đôi vừa lứa! Chúc hai bạn luôn nắm tay nhau qua mọi thăng trầm của cuộc sống.' },
    { label: 'Tổ ấm ngập nắng', text: 'Chúc cho tổ ấm của hai bạn luôn ngập tràn nắng ấm, bình yên và những điều tốt đẹp nhất.' },
    { label: 'Lời chúc từ xa', text: 'Dù không thể có mặt, mình vẫn gửi lời chúc phúc chân thành nhất. Hạnh phúc thật nhiều nhé!' }
  ],

  // Nhạc nền: đặt file mp3 vào public/assets/audio/ (để trống '' nếu không dùng)
  music: 'assets/audio/music.mp3',

  footerNote: 'Sự hiện diện của quý khách là niềm vinh hạnh của gia đình chúng tôi!',

  // Chỉ dùng khi CHƯA cấu hình Supabase (chế độ xem thử)
  demoWishes: [
    { name: 'Anh Ba ngoài Hà Nội', message: 'Chúc hai bạn giữ được sự kiên nhẫn dành cho nhau.' },
    { name: 'Gia đình thông gia', message: 'Mừng hạnh phúc trăm năm, vạn sự như ý.' },
    { name: 'Thầy cô trường cũ', message: 'Nhà mới, chuyện mới, mong toàn chuyện lành.' },
    { name: 'Bạn bè đại học', message: 'Chúc hai em luôn nhìn nhau như hôm nay.' },
    { name: 'Gia đình bác Hoàng', message: 'Cảm ơn bữa tiệc thật chu đáo. Chúc mừng hai bạn.' },
    { name: 'Gia đình cô Lan', message: 'Chúc hai bạn mỗi năm lại thương nhau hơn một chút.' },
    { name: 'Cô Bảy', message: 'Mong tổ ấm của hai em luôn ngập nắng.' },
    { name: 'Chú Tư', message: 'Chúc mừng hai bạn, xứng đôi vừa lứa.' }
  ]
};
