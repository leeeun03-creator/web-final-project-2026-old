// 두 페이지 같이 쓰는 코드임

// 햄버거 메뉴임
const menuBtn = document.querySelector('.menu-btn');
const gnb = document.querySelector('.gnb');

menuBtn.addEventListener('click', function () {
  gnb.classList.toggle('open');
  menuBtn.classList.toggle('open');
});

// 메뉴 누르면 메뉴창 닫을 것임
const gnbLinks = document.querySelectorAll('.gnb-item a');

gnbLinks.forEach(function (link) {
  link.addEventListener('click', function () {
    gnb.classList.remove('open');
    menuBtn.classList.remove('open');
  });
});

// 다크모드임
const themeBtn = document.querySelector('.theme-btn');
const body = document.querySelector('body');

themeBtn.addEventListener('click', function () {
  body.classList.toggle('dark-mode');
});
