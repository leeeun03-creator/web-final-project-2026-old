// 예약 페이지 코드임

// 빵 고르기 모달임
const pickBtn = document.querySelector('.pick-btn');
const breadModal = document.querySelector('.bread-modal');
const doneBtn = document.querySelector('.done-btn');

// 빵 고르기 누르면 모달 열 것임
pickBtn.addEventListener('click', function () {
  breadModal.classList.add('open');
});

// 바깥 어두운 곳 누르면 닫을 것임
breadModal.addEventListener('click', function (e) {
  if (e.target === breadModal) {
    breadModal.classList.remove('open');
  }
});

// 선택 완료 누르면 닫을 것임
doneBtn.addEventListener('click', function () {
  breadModal.classList.remove('open');
});
