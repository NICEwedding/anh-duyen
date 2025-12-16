/* config.js - cấu hình dễ chỉnh
   Nếu anh có iframe embed chính xác từ Google Maps (Share > Embed a map),
   paste src vào mapEmbed. Nếu không, mapEmbed để trống và script sẽ
   hiển thị một bản đồ tìm kiếm bằng mapUrl.
*/
const WEDDING_CONFIG = {
  groomName: " Tuấn Anh  ",
  brideName: "Hồng Duyên ",

  weddingDate: "01/23/2026  10:00:00",
  location: "Xóm 1 - Quỳnh Đô - Vĩnh Quỳnh - Thanh Trì - Hà Nội  ",

  // link mở ngoài (mở app Google Maps trên điện thoại)
  mapUrl: "https://maps.app.goo.gl/2M2EsHdTvryZxe6c9",

  // link embed hiển thị trực tiếp trong trang
  mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5274.055333513843!2d105.8389558!3d20.940962700000004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3135ada2e92dedf5%3A0x90c2cec3c639343c!2zVHJ1bmcgVMOibSBQaGEgTcOgdSBTxqFuIEjDsmEgS2jDoW5o!5e1!3m2!1svi!2s!4v1765881492661!5m2!1svi!2s",
  heroImage: "assets/hero-cover.jpg",
  doorLeft: "assets/A.png",
  doorRight: "assets/B.png",

  music: "assets/Music.mp3",

  effectImage: "assets/effect.png",
  effectEnabled: true,

  videoUrl: "https://www.youtube.com/embed/mClbXyoE85I",

  gallery: [
    {src:"assets/g1.jpg"},
    {src:"assets/g2.jpg"},
    {src:"assets/g3.jpg"},
    {src:"assets/g4.jpg"},
    {src:"assets/g5.jpg"},
    {src:"assets/g6.jpg"},
    {src:"assets/g7.jpg"},
    {src:"assets/g8.jpg"},
    {src:"assets/g9.jpg"},
    {src:"assets/g10.jpg"},
	{src:"assets/g11.jpg"},
    {src:"assets/g12.jpg"},
    {src:"assets/g13.jpg"},
    {src:"assets/g14.jpg"},
	{src:"assets/g15.jpg"},
    {src:"assets/g16.jpg"}
  ],

  invitation: {
    groomSide: {
      avatar: "assets/g1.jpg",
      name: "Tuấn Anh ",
      parents: "Bố: Đỗ Quốc Cường <br>Mẹ: Hoàng Thị Thảo",
      address: "Địa chỉ: Xóm 1 - Quỳnh Đô - Vĩnh Quỳnh - Thanh Trì - Hà Nội	"
    },
    brideSide: {
      avatar: "assets/g2.jpg",
      name: "Hồng Duyên",
      parents: "Bố: Phạm Văn Nhiệm<br>Mẹ: Nguyễn Thị Lan",
      address: "Địa chỉ: Thôn Phí Xá - X. Lê Hồng - H. Thanh Miện - T. Hải Dương"
    }
  },
  qr: [
    {src: "assets/QR01.jpg", title: "DO TUAN ANH ", info: "19033605234018 - Techcombank"},
    {src: "assets/QR02.jpg", title: "PHAM THI HONG DUYEN", info: "1050551577 - vietcombank"}
  ],
};
