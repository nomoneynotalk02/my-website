(function () {
  // Danh sách menu — sửa ở đây, tất cả page đổi theo
  const menuItems = [
    { href: "index.html", label: "Trang chủ" },
    { href: "about.html", label: "Giới thiệu" },
    { href: "contact.html", label: "Liên hệ" }
  ];

  // Lấy tên file hiện tại để đánh dấu active
  const current = location.pathname.split("/").pop() || "index.html";

  // Chèn menu
  const header = document.querySelector(".site-header");
  if (header) {
    header.innerHTML = `
      <div class="container">
        <a href="index.html" class="site-logo">My Site</a>
        <ul class="site-nav">
          ${menuItems.map(item => `
            <li><a href="${item.href}" class="${item.href === current ? "active" : ""}">${item.label}</a></li>
          `).join("")}
        </ul>
      </div>
    `;
  }

  // Chèn footer
  const footer = document.querySelector(".site-footer");
  if (footer) {
    footer.innerHTML = `© ${new Date().getFullYear()} My Site — Chạy local`;
  }
})();