// 예약 페이지 코드임

// 픽업 날짜 달력임 (Flatpickr, 내일부터 고를 수 있음)
const datePicker = flatpickr('#pickupDate', {
  locale: 'ko',
  dateFormat: 'Y-m-d',
  minDate: new Date().fp_incr(1),
  disableMobile: true,
  // 날짜 고르면 빨간 표시 지울 것임
  onChange: function () {
    document.querySelector('#pickupDate').parentElement.classList.remove('error');
  }
});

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
    showPick();
    breadModal.classList.remove('open');
  }
});

// 선택 완료 누르면 고른 빵 보여 주고 닫을 것임
doneBtn.addEventListener('click', function () {
  showPick();
  breadModal.classList.remove('open');
});

// 빵 수량임
const breads = document.querySelectorAll('.bread');
const selectNum = document.querySelector('.select-num');
const selectText = document.querySelector('.select-text');

breads.forEach(function (bread) {
  const minus = bread.querySelector('.minus');
  const plus = bread.querySelector('.plus');
  const count = bread.querySelector('.count');

  // + 누르면 1개 늘릴 것임
  plus.addEventListener('click', function () {
    count.textContent = Number(count.textContent) + 1;
    updateModal();
  });

  // − 누르면 1개 줄일 것임 (0 밑으로는 안 감)
  minus.addEventListener('click', function () {
    if (Number(count.textContent) > 0) {
      count.textContent = Number(count.textContent) - 1;
    }
    updateModal();
  });
});

// 모달 아래 '몇 개 선택' 글자 바꿀 것임
function updateModal() {
  let num = 0;
  let names = [];

  breads.forEach(function (bread) {
    const n = Number(bread.querySelector('.count').textContent);
    const name = bread.querySelector('.bread-name').textContent;
    const minus = bread.querySelector('.minus');

    if (n > 0) {
      num = num + n;
      names.push(name + ' ' + n);
      minus.classList.remove('off');
    } else {
      minus.classList.add('off');
    }
  });

  selectNum.textContent = num + '개 선택';
  selectText.textContent = names.join(', ');
}

// 신청서에 고른 빵 카드랑 합계 보여 줄 것임
const pick = document.querySelector('.pick');
const pickList = document.querySelector('.pick-list');
const pickCount = document.querySelector('.pick-count');
const pickSum = document.querySelector('.pick-sum');

function showPick() {
  let num = 0;
  let sum = 0;
  pickList.innerHTML = '';

  breads.forEach(function (bread) {
    const n = Number(bread.querySelector('.count').textContent);
    const name = bread.querySelector('.bread-name').textContent;
    const img = bread.querySelector('.bread-img').getAttribute('src');
    const price = Number(bread.dataset.price);

    if (n > 0) {
      num = num + n;
      sum = sum + price * n;
      pickList.innerHTML += `
        <li class="pick-item">
          <img class="pick-img" src="${img}" alt="${name}">
          <div class="pick-info">
            <div>
              <p class="pick-name">${name}</p>
              <p class="pick-num">${n}개</p>
            </div>
            <p class="pick-price">${(price * n).toLocaleString()}원</p>
          </div>
        </li>`;
    }
  });

  pickCount.textContent = '합계 (' + num + '개)';
  pickSum.textContent = sum.toLocaleString() + '원';

  // 고른 빵 있을 때만 보일 것임
  if (num > 0) {
    pick.classList.add('show');
    pickBtn.parentElement.classList.remove('error');
  } else {
    pick.classList.remove('show');
  }
}

// 처음엔 − 버튼 흐리게 할 것임
updateModal();

// 폼 검사임
const form = document.querySelector('.form');
const nameInput = document.querySelector('#name');
const phoneInput = document.querySelector('#phone');
const emailInput = document.querySelector('#email');
const typeInput = document.querySelector('#type');
const dateInput = document.querySelector('#pickupDate');

// 에러 문구 있으면 칸에 error 붙이고 문구 바꿀 것임, 없으면 뗄 것임
function check(input, msg) {
  const field = input.parentElement;

  if (msg !== '') {
    field.classList.add('error');
    field.querySelector('.msg').textContent = msg;
  } else {
    field.classList.remove('error');
  }
}

// 모달에서 고른 빵 개수 셀 것임
function breadCount() {
  let num = 0;
  breads.forEach(function (bread) {
    num = num + Number(bread.querySelector('.count').textContent);
  });
  return num;
}

form.addEventListener('submit', function (e) {
  e.preventDefault();

  const nameRule = /^[가-힣a-zA-Z\s]+$/;
  const phoneRule = /^010-\d{4}-\d{4}$/;
  const emailRule = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const name = nameInput.value.trim();
  const phone = phoneInput.value.trim();
  const email = emailInput.value.trim();

  // 이름: 빈칸 → 2글자 이상 → 한글·영어만
  let msg = '';
  if (name === '') {
    msg = '이름을 입력해 주세요.';
  } else if (name.length < 2) {
    msg = '이름은 2글자 이상 입력해 주세요.';
  } else if (!nameRule.test(name)) {
    msg = '이름은 한글이나 영어로 입력해 주세요.';
  }
  check(nameInput, msg);

  // 연락처: 빈칸 → 010-0000-0000 형식
  msg = '';
  if (phone === '') {
    msg = '연락처를 입력해 주세요.';
  } else if (!phoneRule.test(phone)) {
    msg = '010-0000-0000 형식으로 입력해 주세요.';
  }
  check(phoneInput, msg);

  // 이메일: 선택이라 썼을 때만 형식 검사할 것임
  msg = '';
  if (email !== '' && !emailRule.test(email)) {
    msg = '이메일 형식으로 입력해 주세요. (예: example@email.com)';
  }
  check(emailInput, msg);

  // 문의 유형: 안 고르면 에러
  msg = '';
  if (typeInput.value === '') {
    msg = '문의 유형을 선택해 주세요.';
  }
  check(typeInput, msg);

  // 픽업 날짜: 안 고르면 에러
  msg = '';
  if (dateInput.value === '') {
    msg = '픽업 날짜를 선택해 주세요.';
  }
  check(dateInput, msg);

  // 빵: 예약은 1개 이상, 단체 주문은 10개 이상
  msg = '';
  if (typeInput.value === '예약' && breadCount() < 1) {
    msg = '빵을 1개 이상 골라 주세요.';
  } else if (typeInput.value === '단체 주문' && breadCount() < 10) {
    msg = '단체 주문은 빵을 10개 이상 골라 주세요.';
  }
  check(pickBtn, msg);

  // 틀린 칸이 없으면 접수 완료 모달 열 것임
  if (form.querySelector('.field.error') === null) {
    openDone();
  }
});

// 접수 완료 모달임
const doneModal = document.querySelector('.done-modal');
const okBtn = document.querySelector('.ok-btn');

function openDone() {
  showPick();
  document.querySelector('.sum-name').textContent = nameInput.value;
  document.querySelector('.sum-date').textContent = dateInput.value;
  document.querySelector('.sum-bread').textContent = selectText.textContent || '선택 안 함';
  document.querySelector('.sum-total').textContent = pickSum.textContent;
  doneModal.classList.add('open');
}

// 확인 누르면 닫고 신청서 비울 것임
okBtn.addEventListener('click', function () {
  doneModal.classList.remove('open');
  form.reset();
  datePicker.clear();

  breads.forEach(function (bread) {
    bread.querySelector('.count').textContent = 0;
  });
  updateModal();
  showPick();
});

// 다시 입력하면 빨간 표시 지울 것임
const inputs = document.querySelectorAll('.form .input');

inputs.forEach(function (input) {
  input.addEventListener('input', function () {
    input.parentElement.classList.remove('error');
  });
});
