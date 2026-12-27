const drawerIcon = document.querySelector("#js-drawer-icon");
const drawerMenu = document.querySelector("#js-drawer-menu");

// ボタンを押すたびに開閉
drawerIcon.addEventListener("click", () => {
  const isOpen = drawerMenu.classList.toggle("is-open");
  drawerIcon.classList.toggle("is-open", isOpen);
  drawerIcon.setAttribute("aria-expanded", isOpen);
});

// メニュー内のリンクを押したら閉じる
drawerMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    drawerMenu.classList.remove("is-open");
    drawerIcon.classList.remove("is-open");
    drawerIcon.setAttribute("aria-expanded", "false");
  });
});