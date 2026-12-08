// 개발자 도구의 Console에서 연결을 확인합니다.
console.log('JavaScript가 연결되었습니다.');

// 알림 신청 폼의 네 요소를 id로 찾습니다.
const subscribeForm = document.querySelector('#subscribe-form');
const emailInput = document.querySelector('#email');
const subscribeButton = document.querySelector('#subscribeButton');
const subscribeMessage = document.querySelector('#subscribeMessage');

// 이메일 모양인지 확인하는 규칙입니다. (아이디@도메인.확장자)
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// 버튼의 처음 문구를 기억해 두고, 신청이 끝났는지를 상태로 가집니다.
const defaultButtonText = subscribeButton.textContent;
let isSubscribed = false;

// 안내 문구와 입력창의 모양을 결과에 맞게 바꿉니다.
function showMessage(text, type) {
  subscribeMessage.textContent = text;
  subscribeMessage.classList.remove('is-error', 'is-success');
  emailInput.classList.remove('is-invalid');

  if (type === 'error') {
    subscribeMessage.classList.add('is-error');
    emailInput.classList.add('is-invalid');
  } else if (type === 'success') {
    subscribeMessage.classList.add('is-success');
  }
}

// 입력값을 확인하고 결과에 맞는 안내와 버튼 상태를 보여줍니다.
function handleSubscribe(event) {
  event.preventDefault();

  const email = emailInput.value.trim();

  if (email === '') {
    showMessage('이메일을 입력해 주세요.', 'error');
    emailInput.focus();
    return;
  }

  if (!emailPattern.test(email)) {
    showMessage('이메일 형식이 올바르지 않습니다. name@example.com 처럼 입력해 주세요.', 'error');
    emailInput.focus();
    return;
  }

  isSubscribed = true;
  showMessage(`${email} 으로 시세 알림을 보내드립니다.`, 'success');
  subscribeButton.textContent = '신청 완료';
  subscribeButton.classList.add('is-done');
  subscribeButton.disabled = true;
}

// 이메일을 다시 고치면 상태에 따라 화면을 되돌립니다.
function handleInput() {
  if (isSubscribed) {
    isSubscribed = false;
    subscribeButton.textContent = defaultButtonText;
    subscribeButton.classList.remove('is-done');
    subscribeButton.disabled = false;
    showMessage('', '');
    return;
  }

  if (subscribeMessage.classList.contains('is-error')) {
    showMessage('', '');
  }
}

subscribeForm.addEventListener('submit', handleSubscribe);
emailInput.addEventListener('input', handleInput);

// 알림 설정 영역의 여섯 요소를 id로 찾습니다.
const themeButton = document.querySelector('#themeButton');
const tickerInput = document.querySelector('#ticker');
const tickerCount = document.querySelector('#tickerCount');
const agreeCheck = document.querySelector('#agreeCheck');
const agreeMessage = document.querySelector('#agreeMessage');
const startButton = document.querySelector('#startButton');

// click: body의 dark 클래스를 켜고 끄며 버튼 문구를 맞춥니다.
function handleThemeClick() {
  const isDark = document.body.classList.toggle('dark');
  themeButton.textContent = isDark ? '라이트 테마로 바꾸기' : '다크 테마로 바꾸기';
  themeButton.setAttribute('aria-pressed', String(isDark));
}

// input: 글자를 넣거나 지울 때마다 현재 글자 수를 보여줍니다.
function handleTickerInput() {
  const currentLength = tickerInput.value.length;
  tickerCount.textContent = currentLength + ' / 10';
}

// change: 동의 여부에 따라 문구·클래스·버튼 상태를 함께 바꿉니다.
function handleAgreeChange() {
  const agreed = agreeCheck.checked;
  startButton.disabled = !agreed;
  agreeMessage.textContent = agreed ? '알림 수신에 동의했습니다.' : '알림 수신 동의 전입니다.';

  if (agreed) {
    agreeMessage.classList.add('is-ready');
  } else {
    agreeMessage.classList.remove('is-ready');
  }
}

themeButton.addEventListener('click', handleThemeClick);
tickerInput.addEventListener('input', handleTickerInput);
agreeCheck.addEventListener('change', handleAgreeChange);

// 기능 탭: 버튼과 패널을 모두 찾아 같은 click 함수를 연결합니다.
const tabs = document.querySelectorAll('.tab');
const panels = document.querySelectorAll('.panel');

// 모든 탭과 패널을 선택되지 않은 상태로 되돌립니다.
function resetTabsAndPanels() {
  tabs.forEach(function (tab) {
    tab.classList.remove('is-active');
    tab.setAttribute('aria-selected', 'false');
    tab.tabIndex = -1;
  });
  panels.forEach(function (panel) {
    panel.classList.remove('is-active');
    panel.hidden = true;
  });
}

// 누른 탭과 data-target이 가리키는 패널만 선택 상태로 만듭니다.
function activateTab(clickedTab) {
  const targetSelector = clickedTab.dataset.target;
  const targetPanel = document.querySelector(targetSelector);
  clickedTab.classList.add('is-active');
  clickedTab.setAttribute('aria-selected', 'true');
  clickedTab.tabIndex = 0;
  targetPanel.classList.add('is-active');
  targetPanel.hidden = false;
}

function handleTabClick(event) {
  resetTabsAndPanels();
  activateTab(event.currentTarget);
}

// 방향키로 옆 탭을 고릅니다. 선택된 탭만 Tab 순서에 들어가고(tabIndex 0), 나머지는 방향키로 옮겨 갑니다.
const tabKeySteps = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };

function handleTabKeydown(event) {
  const list = Array.prototype.slice.call(tabs);
  const index = list.indexOf(event.currentTarget);
  let nextIndex;

  if (event.key in tabKeySteps) {
    nextIndex = (index + tabKeySteps[event.key] + list.length) % list.length;
  } else if (event.key === 'Home') {
    nextIndex = 0;
  } else if (event.key === 'End') {
    nextIndex = list.length - 1;
  } else {
    return;
  }

  event.preventDefault();
  resetTabsAndPanels();
  activateTab(list[nextIndex]);
  list[nextIndex].focus();
}

tabs.forEach(function (tab) {
  tab.addEventListener('click', handleTabClick);
  tab.addEventListener('keydown', handleTabKeydown);
});

// 알림 등록 흐름: 알림 시작하기 버튼에서 들어와 종목 → 조건 → 확인 → 완료 순서로 진행합니다.
const alertFlow = document.querySelector('#alertFlow');
const alertSteps = document.querySelectorAll('.alert-step');
const alertProgress = document.querySelector('#alertProgress');
const alertTicker = document.querySelector('#alertTicker');
const alertTickerError = document.querySelector('#alertTickerError');
const alertCondition = document.querySelector('#alertCondition');
const targetPriceField = document.querySelector('#targetPriceField');
const targetPrice = document.querySelector('#targetPrice');
const targetPriceError = document.querySelector('#targetPriceError');
const alertSummary = document.querySelector('#alertSummary');
const alertResult = document.querySelector('#alertResult');
const alertConfirm = document.querySelector('#alertConfirm');
const alertConfirmText = document.querySelector('#alertConfirmText');
const alertDuplicateError = document.querySelector('#alertDuplicateError');
const alertConditionTitle = document.querySelector('#alertConditionTitle');

// 단계 번호에 맞는 영역 하나만 보이고 진행 표시를 맞춥니다.
// save 가 true 이면 1~3단계로 옮길 때마다 작성 중인 내용을 임시 보관합니다. 복구할 때는 false 로 불러 다시 저장하지 않습니다.
let currentStep = 1;

function showStep(step, save = true) {
  currentStep = step;
  alertSteps.forEach(function (item) {
    item.hidden = Number(item.dataset.step) !== step;
  });
  alertProgress.textContent = step <= 3 ? step + ' / 3 · 등록 단계' : '등록 완료';
  // 1단계를 건너뛰고 2단계에서 시작해도 어느 종목의 조건인지 알 수 있게 제목에 종목을 붙입니다.
  const ticker = alertTicker.value.trim().toUpperCase();
  alertConditionTitle.textContent = ticker ? ticker + ' 알림 조건' : '알림 조건';
  if (save && step <= 3) {
    saveDraft();
  }
}

// 입력창에 오류 표시를 붙이거나 뗍니다.
function setFieldError(input, errorElement, message) {
  errorElement.textContent = message;
  if (message) {
    input.classList.add('has-error');
    input.focus();
  } else {
    input.classList.remove('has-error');
  }
}

// 입력·선택한 값을 한 문장으로 만듭니다.
function makeAlertSummary() {
  const ticker = alertTicker.value.trim().toUpperCase();
  if (alertCondition.value === 'target') {
    const price = Number(targetPrice.value).toLocaleString('ko-KR');
    return ticker + ' · 목표 가격 ' + price + ' 도달 시 알림';
  }
  return ticker + ' · 하루 한 번 시세 요약 알림';
}

// 진입: 동의 후 켜진 알림 시작하기 버튼을 누르면 흐름이 열립니다.
// 알림 설정의 관심 종목에 이미 적은 종목이 있으면 1단계에 채우고 조건(2단계)부터 시작해 같은 종목을 두 번 쓰지 않게 합니다.
// 종목을 바꾸려면 2단계의 이전 버튼으로 1단계에 돌아갑니다.
function handleStartClick() {
  // 등록을 마친 뒤 다시 시작하면 지난 알림의 값을 비우고 새로 씁니다.
  if (currentStep === 4) {
    resetAlertFlow();
  }
  const watchTicker = tickerInput.value.trim().toUpperCase();
  if (watchTicker && alertTicker.value.trim() === '') {
    alertTicker.value = watchTicker;
  }
  const hasTicker = alertTicker.value.trim() !== '';

  alertFlow.hidden = false;
  showStep(hasTicker ? 2 : 1);
  moveToSection('#alertFlow');
  if (hasTicker) {
    alertCondition.focus();
  } else {
    alertTicker.focus();
  }
}

// 1단계 → 2단계: 종목 코드가 비어 있으면 현재 단계에 머뭅니다.
function handleNext1Click() {
  if (alertTicker.value.trim() === '') {
    setFieldError(alertTicker, alertTickerError, '알림받을 종목 코드를 입력해 주세요.');
    return;
  }
  setFieldError(alertTicker, alertTickerError, '');
  showStep(2);
}

// 조건 선택: 목표 가격 도달일 때만 가격 입력칸을 보입니다.
function handleConditionChange() {
  const needsPrice = alertCondition.value === 'target';
  targetPriceField.hidden = !needsPrice;
  if (!needsPrice) {
    targetPrice.value = '';
    setFieldError(targetPrice, targetPriceError, '');
  }
}

// 2단계 → 3단계: 보이는 가격 입력칸만 검사하고 요약을 만듭니다.
function handleNext2Click() {
  const needsPrice = alertCondition.value === 'target';
  const price = Number(targetPrice.value);
  if (needsPrice && (targetPrice.value.trim() === '' || !(price > 0))) {
    setFieldError(targetPrice, targetPriceError, '목표 가격을 0보다 큰 숫자로 입력해 주세요.');
    return;
  }
  setFieldError(targetPrice, targetPriceError, '');
  alertSummary.textContent = makeAlertSummary();
  alertDuplicateError.textContent = '';
  showStep(3);
}

// 이전: 값은 그대로 두고 단계만 돌아갑니다.
function handleBack2Click() {
  showStep(1);
}

function handleBack3Click() {
  showStep(2);
}

// 확인 팝업: 같은 알림이 이미 목록에 있으면 열지 않고 3단계에서 고칠 방법을 보여줍니다.
// 취소하면 값을 유지한 채 닫고, 확정하면 목록에 넣고 완료 단계로 갑니다.
function handleCompleteClick() {
  if (isDuplicateAlert()) {
    alertDuplicateError.textContent = '이미 등록된 알림입니다. 이전으로 돌아가 종목이나 조건을 바꿔 주세요.';
    return;
  }
  alertDuplicateError.textContent = '';
  alertConfirmText.textContent = alertSummary.textContent;
  alertConfirm.showModal();
}

function handleConfirmCancel() {
  alertConfirm.close();
}

function handleConfirmSubmit() {
  alertConfirm.close();
  addRegisteredAlert();
  // 등록에 성공했으니 작성 중이던 임시값은 지웁니다. 등록한 알림은 목록 저장소에 남습니다.
  clearDraft();
  alertResult.textContent = alertSummary.textContent;
  showStep(4);
}

// 등록 흐름의 입력·선택·오류·진행 상태만 처음으로 되돌립니다. 등록한 알림 목록은 그대로 둡니다.
function resetAlertFlow() {
  clearDraft();
  alertTicker.value = '';
  alertCondition.value = 'target';
  targetPrice.value = '';
  targetPriceField.hidden = false;
  setFieldError(alertTicker, alertTickerError, '');
  setFieldError(targetPrice, targetPriceError, '');
  alertDuplicateError.textContent = '';
  alertSummary.textContent = '';
  alertResult.textContent = '';
  showStep(1, false);
  alertTicker.focus();
}

// 다시 등록하기: 완료 화면에서 새 알림을 처음부터 씁니다.
function handleRestartClick() {
  resetAlertFlow();
}

startButton.addEventListener('click', handleStartClick);
document.querySelector('#alertNext1').addEventListener('click', handleNext1Click);
alertCondition.addEventListener('change', handleConditionChange);
document.querySelector('#alertNext2').addEventListener('click', handleNext2Click);
document.querySelector('#alertBack2').addEventListener('click', handleBack2Click);
document.querySelector('#alertBack3').addEventListener('click', handleBack3Click);
document.querySelector('#alertComplete').addEventListener('click', handleCompleteClick);
document.querySelector('#confirmCancel').addEventListener('click', handleConfirmCancel);
document.querySelector('#confirmSubmit').addEventListener('click', handleConfirmSubmit);
document.querySelector('#alertRestart').addEventListener('click', handleRestartClick);

// 등록한 알림 목록: 등록 확정한 알림을 쌓아 보여주고, 항목마다 삭제할 수 있습니다.
const alertListSection = document.querySelector('#alertList');
const alertListItems = document.querySelector('#alertListItems');
const alertListCount = document.querySelector('#alertListCount');
const alertListEmpty = document.querySelector('#alertListEmpty');
const alertListMessage = document.querySelector('#alertListMessage');
const alertListAdd = document.querySelector('#alertListAdd');
const alertShowList = document.querySelector('#alertShowList');
const deleteConfirm = document.querySelector('#deleteConfirm');
const deleteConfirmText = document.querySelector('#deleteConfirmText');
const deleteCancel = document.querySelector('#deleteCancel');
const deleteSubmit = document.querySelector('#deleteSubmit');

const filterButtons = document.querySelectorAll('.filter-button');

// 등록한 알림을 배열로 가집니다. 삭제할 때 찾을 수 있도록 번호를 하나씩 붙입니다.
// 등록 확정한 알림은 localStorage 에 두어 새로고침하거나 다시 열어도 남게 합니다.
const savedAlertsKey = 'price-alert-list-v1';
const registeredAlerts = [];
let nextAlertId = 1;

function saveAlertList() {
  try {
    localStorage.setItem(savedAlertsKey, JSON.stringify(registeredAlerts));
  } catch (error) {
    showListMessage('등록한 알림을 이 브라우저에 저장하지 못했습니다. 새로고침하면 목록이 사라질 수 있습니다.', 'error');
  }
}

// 읽을 수 없거나 모양이 다른 값은 건너뛰고 빈 목록으로 시작합니다.
function loadAlertList() {
  let saved = null;
  try {
    saved = JSON.parse(localStorage.getItem(savedAlertsKey));
  } catch (error) {
    saved = null;
  }
  if (!Array.isArray(saved)) {
    return;
  }
  saved.forEach(function (alert) {
    if (alert && Number.isInteger(alert.id) && typeof alert.summary === 'string'
        && (alert.condition === 'target' || alert.condition === 'daily')) {
      registeredAlerts.push(alert);
      nextAlertId = Math.max(nextAlertId, alert.id + 1);
    }
  });
}
let pendingDeleteId = null;

// 목록 필터: all(전체) · target(목표 가격 도달) · daily(시세 요약)
let currentFilter = 'all';
const filterNames = { target: '목표 가격 도달', daily: '시세 요약' };

// 선택한 필터 조건에 맞는 알림만 골라냅니다.
function getVisibleAlerts() {
  return registeredAlerts.filter(function (alert) {
    if (currentFilter === 'all') return true;
    return alert.condition === currentFilter;
  });
}

// 필터 버튼의 선택 표시(is-active)와 aria-pressed 를 currentFilter 에 맞춥니다.
function updateFilterButtons() {
  filterButtons.forEach(function (button) {
    const selected = button.dataset.filter === currentFilter;
    button.classList.toggle('is-active', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
}

function handleFilterClick(event) {
  currentFilter = event.currentTarget.dataset.filter;
  updateFilterButtons();
  renderAlertList();
}

// 목록 아래 결과 문구를 결과 종류에 맞는 색으로 보여줍니다.
function showListMessage(text, type) {
  alertListMessage.textContent = text;
  alertListMessage.classList.remove('is-success', 'is-error', 'is-muted');
  if (type) {
    alertListMessage.classList.add('is-' + type);
  }
}

// 지금 3단계에 있는 종목·조건·가격이 목록에 이미 있는지 확인합니다.
function isDuplicateAlert() {
  const ticker = alertTicker.value.trim().toUpperCase();
  const condition = alertCondition.value;
  const price = condition === 'target' ? Number(targetPrice.value) : null;
  return registeredAlerts.some(function (alert) {
    return alert.ticker === ticker && alert.condition === condition && alert.price === price;
  });
}

// 목록 항목 하나를 만듭니다. 문구와 삭제 버튼을 한 줄에 둡니다.
function createAlertItem(alert) {
  const item = document.createElement('li');
  item.className = 'alert-item';
  item.dataset.id = String(alert.id);

  const text = document.createElement('span');
  text.className = 'alert-item-text';
  text.textContent = alert.summary;

  const deleteButton = document.createElement('button');
  deleteButton.type = 'button';
  deleteButton.className = 'button secondary-button alert-item-delete';
  deleteButton.dataset.id = String(alert.id);
  deleteButton.textContent = '삭제';
  deleteButton.setAttribute('aria-label', alert.summary + ' 삭제');
  deleteButton.addEventListener('click', handleDeleteClick);

  item.appendChild(text);
  item.appendChild(deleteButton);
  return item;
}

// 필터에 맞는 알림만 다시 그리고, 표시 개수와 빈 결과 안내를 같은 기준으로 맞춥니다.
function renderAlertList() {
  const visibleAlerts = getVisibleAlerts();
  const total = registeredAlerts.length;
  const count = visibleAlerts.length;

  alertListItems.textContent = '';
  visibleAlerts.forEach(function (alert) {
    alertListItems.appendChild(createAlertItem(alert));
  });

  alertListCount.textContent = currentFilter === 'all'
    ? '전체 ' + total + '개'
    : filterNames[currentFilter] + ' ' + count + '개 · 전체 ' + total + '개';
  alertListItems.hidden = count === 0;
  alertListEmpty.hidden = count > 0;

  // 전체가 비었을 때와 선택한 조건의 결과만 없을 때를 다르게 안내합니다.
  if (count === 0) {
    alertListEmpty.textContent = total === 0
      ? '등록한 알림이 없습니다.'
      : filterNames[currentFilter] + ' 알림이 없습니다.';
  }
}

// 등록 확정한 알림을 배열에 넣고 목록과 결과 문구를 갱신합니다.
function addRegisteredAlert() {
  const condition = alertCondition.value;
  const newAlert = {
    id: nextAlertId,
    ticker: alertTicker.value.trim().toUpperCase(),
    condition: condition,
    price: condition === 'target' ? Number(targetPrice.value) : null,
    summary: alertSummary.textContent
  };
  nextAlertId += 1;
  registeredAlerts.push(newAlert);
  saveAlertList();
  // 새로 등록한 알림이 필터에 가려지지 않도록 전체 보기로 되돌립니다.
  currentFilter = 'all';
  updateFilterButtons();
  renderAlertList();
  showListMessage('등록했습니다: ' + newAlert.summary, 'success');
}

// 완료 단계의 등록한 알림 보기: 목록 영역으로 이동합니다.
function handleShowListClick() {
  moveToSection('#alertList');
  alertListAdd.focus({ preventScroll: true });
}

// 목록의 알림 등록하기: 동의 전이면 안내하고 동의 체크로 보내고, 동의 후면 등록 흐름을 엽니다.
function handleListAddClick() {
  if (!agreeCheck.checked) {
    showListMessage('알림 수신에 동의한 뒤 등록할 수 있습니다.', 'error');
    moveToSection('#settings');
    agreeCheck.focus();
    return;
  }
  showListMessage('', '');
  handleStartClick();
}

// 삭제 버튼: 어느 항목인지 기억하고 확인 팝업을 엽니다.
function handleDeleteClick(event) {
  pendingDeleteId = Number(event.currentTarget.dataset.id);
  const target = registeredAlerts.find(function (alert) {
    return alert.id === pendingDeleteId;
  });
  deleteConfirmText.textContent = target.summary;
  deleteConfirm.showModal();
}

// 삭제 확정: 배열에서 빼고 목록을 다시 그린 뒤, 남은 항목이나 등록 버튼으로 포커스를 옮깁니다.
function handleDeleteSubmit() {
  const index = registeredAlerts.findIndex(function (alert) {
    return alert.id === pendingDeleteId;
  });
  const removed = registeredAlerts.splice(index, 1)[0];
  saveAlertList();
  pendingDeleteId = null;
  deleteConfirm.close();
  renderAlertList();
  showListMessage('삭제했습니다: ' + removed.summary, 'success');

  const nextButton = alertListItems.querySelector('.alert-item-delete');
  if (nextButton) {
    nextButton.focus();
  } else {
    alertListAdd.focus();
  }
}

// 취소 버튼: 팝업만 닫습니다. 닫힘 처리는 아래 close 이벤트에서 합니다.
function handleDeleteCancel() {
  deleteConfirm.close();
}

// 팝업이 닫혔는데 삭제하지 않았다면(취소 버튼·Esc) 목록을 그대로 두고 취소했다고 알립니다.
function handleDeleteClose() {
  if (pendingDeleteId === null) {
    return;
  }
  const cancelledId = pendingDeleteId;
  pendingDeleteId = null;
  showListMessage('삭제를 취소했습니다.', 'muted');
  const button = alertListItems.querySelector('.alert-item-delete[data-id="' + cancelledId + '"]');
  if (button) {
    button.focus();
  }
}

alertShowList.addEventListener('click', handleShowListClick);
alertListAdd.addEventListener('click', handleListAddClick);
deleteCancel.addEventListener('click', handleDeleteCancel);
deleteSubmit.addEventListener('click', handleDeleteSubmit);
deleteConfirm.addEventListener('close', handleDeleteClose);
filterButtons.forEach(function (button) {
  button.addEventListener('click', handleFilterClick);
});

loadAlertList();
renderAlertList();

// 주요 메뉴: 주소의 hash 와 메뉴의 is-current · aria-current 를 같은 목적지로 맞춥니다.
const mainNav = document.querySelector('#main-nav');
const menuToggle = document.querySelector('#menu-toggle');
const navLinks = document.querySelectorAll('.main-nav a');

// 메뉴에 없는 영역은 그 영역이 속한 메뉴로 표시합니다. (알림 등록은 알림 설정에서 열립니다)
const navAliases = { '#alertFlow': '#settings' };

function updateCurrentNav() {
  const rawHash = window.location.hash;
  const hash = navAliases[rawHash] || rawHash;
  const hasMatch = Array.prototype.some.call(navLinks, function (link) {
    return link.getAttribute('href') === hash;
  });

  navLinks.forEach(function (link) {
    // 주소에 hash 가 없거나 메뉴에 없는 값이면 첫 메뉴(서비스 소개)를 현재 위치로 봅니다.
    const current = hasMatch ? link.getAttribute('href') === hash : link === navLinks[0];
    link.classList.toggle('is-current', current);
    if (current) {
      link.setAttribute('aria-current', 'page');
    } else {
      link.removeAttribute('aria-current');
    }
  });
}

// 버튼으로 다른 영역에 갈 때도 주소를 바꿔 현재 메뉴와 뒤로 가기가 맞게 합니다.
function moveToSection(hash) {
  if (window.location.hash === hash) {
    document.querySelector(hash).scrollIntoView({ block: 'start' });
  } else {
    window.location.hash = hash;
  }
}

// 모바일 메뉴: 열림 클래스 · 버튼 문구 · aria-expanded 를 한 번에 바꿉니다.
function setMenuOpen(isOpen) {
  mainNav.classList.toggle('is-open', isOpen);
  menuToggle.textContent = isOpen ? '메뉴 닫기' : '메뉴 열기';
  menuToggle.setAttribute('aria-expanded', String(isOpen));
}

menuToggle.addEventListener('click', function () {
  setMenuOpen(!mainNav.classList.contains('is-open'));
});

// 목적지를 고르면 이동은 그대로 두고 펼친 메뉴만 닫습니다.
navLinks.forEach(function (link) {
  link.addEventListener('click', function () {
    setMenuOpen(false);
  });
});

// 메뉴가 펼쳐진 상태에서 Esc 를 누르면 닫고 초점을 메뉴 버튼으로 돌려 놓습니다.
document.addEventListener('keydown', function (event) {
  if (event.key !== 'Escape' || !mainNav.classList.contains('is-open')) {
    return;
  }
  setMenuOpen(false);
  menuToggle.focus();
});

// 첫 화면 시작 버튼: 링크가 알림 설정으로 이동하고, 초점은 관심 종목 칸에 둬 바로 입력하게 합니다.
const heroStart = document.querySelector('#heroStart');

function handleHeroStartClick(event) {
  event.preventDefault();
  moveToSection('#settings');
  tickerInput.focus({ preventScroll: true });
}

heroStart.addEventListener('click', handleHeroStartClick);

window.addEventListener('hashchange', updateCurrentNav);
updateCurrentNav();

// 작성 중 임시 보관: 알림 등록 1~3단계의 입력·선택·단계를 sessionStorage 에 두고,
// 같은 탭에서 새로고침하면 작성하던 단계로 불러옵니다. 등록 확정이나 처음부터 입력하기를 누르면 지웁니다.
const draftKey = 'price-alert-draft-v1';
const draftStatus = document.querySelector('#draftStatus');
const draftDiscard = document.querySelector('#draftDiscard');

function getDraftValues() {
  return {
    agreed: agreeCheck.checked,
    ticker: alertTicker.value,
    condition: alertCondition.value,
    price: targetPrice.value,
    step: currentStep
  };
}

// 아무것도 쓰지 않은 기본 상태는 보관하지 않습니다.
function hasDraftInput(draft) {
  return Boolean(draft.ticker.trim() || draft.price || draft.condition !== 'target' || draft.step > 1);
}

function saveDraft() {
  if (alertFlow.hidden || currentStep > 3) {
    return;
  }
  const draft = getDraftValues();
  if (!hasDraftInput(draft)) {
    clearDraft();
    return;
  }
  try {
    sessionStorage.setItem(draftKey, JSON.stringify(draft));
    const savedMessage = '작성 중인 알림을 임시 보관했습니다.';
    if (draftStatus.textContent !== savedMessage) {
      draftStatus.textContent = savedMessage;
    }
    draftDiscard.hidden = false;
  } catch (error) {
    draftStatus.textContent = '작성 중인 알림을 임시 보관하지 못했습니다. 새로고침하면 입력한 내용이 사라질 수 있습니다.';
  }
}

function readDraft() {
  try {
    const draft = JSON.parse(sessionStorage.getItem(draftKey));
    if (!draft || typeof draft.ticker !== 'string') {
      return null;
    }
    return draft;
  } catch (error) {
    return null;
  }
}

function clearDraft() {
  try {
    sessionStorage.removeItem(draftKey);
  } catch (error) {
    // 저장소에 접근할 수 없으면 지울 것도 없습니다.
  }
  draftDiscard.hidden = true;
  draftStatus.textContent = '';
}

// 값을 먼저 채우고, 앞 단계의 조건을 통과한 단계까지만 엽니다. 3단계는 요약도 다시 만듭니다.
function restoreDraft() {
  const draft = readDraft();
  if (!draft) {
    return;
  }

  agreeCheck.checked = true;
  handleAgreeChange();
  alertTicker.value = draft.ticker.slice(0, 10);
  alertCondition.value = draft.condition === 'daily' ? 'daily' : 'target';
  targetPrice.value = alertCondition.value === 'target' ? String(draft.price || '') : '';
  handleConditionChange();

  const hasTicker = alertTicker.value.trim() !== '';
  const hasPrice = alertCondition.value === 'daily' || Number(targetPrice.value) > 0;
  let step = [1, 2, 3].includes(draft.step) ? draft.step : 1;
  if (!hasTicker) {
    step = 1;
  } else if (step === 3 && !hasPrice) {
    step = 2;
  }
  if (step === 3) {
    alertSummary.textContent = makeAlertSummary();
  }

  alertFlow.hidden = false;
  showStep(step, false);
  // 3단계 요약을 등록 완료 안내로 읽지 않도록, 아직 등록 전이라는 점을 함께 알립니다.
  draftStatus.textContent = step === 3
    ? '작성하던 알림을 불러왔습니다. 아직 등록 전이니 3단계에서 알림 등록을 눌러 주세요.'
    : '작성하던 알림을 불러왔습니다. ' + step + '단계부터 이어서 작성하세요.';
  draftDiscard.hidden = false;

  // 주소가 알림 등록이면, 불러오기 전에는 숨어 있던 영역이라 다시 그 위치로 이동합니다.
  if (window.location.hash === '#alertFlow') {
    alertFlow.scrollIntoView({ block: 'start' });
  }
}

// 처음부터 입력하기: 임시값과 입력을 지우고 빈 1단계를 엽니다. 등록한 알림 목록은 그대로입니다.
draftDiscard.addEventListener('click', function () {
  resetAlertFlow();
  draftStatus.textContent = '처음부터 입력할 수 있습니다.';
});

alertTicker.addEventListener('input', saveDraft);
alertCondition.addEventListener('change', saveDraft);
targetPrice.addEventListener('input', saveDraft);

restoreDraft();
