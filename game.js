const welcomeScreen = document.querySelector('#welcome');
const briefingScreen = document.querySelector('#briefing');
const gameScreen = document.querySelector('#game');
const startButton = document.querySelector('#start-shift');
const beginShiftButton = document.querySelector('#begin-shift');
const backTitleButton = document.querySelector('#back-title');
const briefingMascot = document.querySelector('#briefing-mascot');
const backButton = document.querySelector('#back-home');
const tipsDisplay = document.querySelector('#tips');
const moodDisplay = document.querySelector('#mood');
let clockDisplay = document.querySelector('#clock');
const shiftLabel = document.querySelector('#shift-label');
const headerCafeStatus = document.querySelector('#header-cafe-status');
const roomWall = document.querySelector('.room-wall');
const pastryDisplay = document.querySelector('.pastry-display');
const pawprintTrail = document.querySelector('#pawprint-trail');
const wallMenu = document.querySelector('.wall-menu');
const shiftPhotoBackdrop = document.querySelector('#shift-photo-backdrop');
const orderCountDisplay = document.querySelector('#order-count');
const orders = document.querySelector('#orders');
const emptyOrders = document.querySelector('#empty-orders');
const kitchenCooldown = document.querySelector('#kitchen-cooldown');
const cooldownCountdown = document.querySelector('#cooldown-countdown');
const cooldownTaskDisplay = document.querySelector('#cooldown-task');
const upgradeShop = document.querySelector('#upgrade-shop');
const toast = document.querySelector('#toast');
const shiftReminder = document.querySelector('#shift-reminder');
const staffSidebar = document.querySelector('#staff-sidebar');
const ordersSidebar = document.querySelector('#orders-sidebar');
const staffToggle = document.querySelector('#toggle-staff');
const ordersToggle = document.querySelector('#toggle-orders');
const catbookBackdrop = document.querySelector('#catbook-backdrop');
const catbookGrid = document.querySelector('#catbook-grid');
const shiftReminders = [
  'Happy customers leave bigger tips.',
  "It's okay if things get a little messy.",
];
const unlockedCats = new Set(['Miso', 'Mochi', 'Espresso', 'Biscuit']);
const catbookEntries = [
  { name: 'Miso', detail: 'Cash-register connoisseur', color: 'miso' },
  { name: 'Mochi', detail: 'Pastry-display napper', color: 'mochi' },
  { name: 'Espresso', detail: 'Professional drink tumbler', color: 'espresso' },
  { name: 'Biscuit', detail: 'Napkin thief extraordinaire', color: 'biscuit' },
  { name: 'Pickles', detail: 'Only visits after closing', color: 'pickles' },
];
const attractions = {
  foam: { cat: 'Mochi', message: 'Milk foam! Mochi has wandered over for a sleepy little sip.', icon: 'zZ', task: 'dozing beside the milk foam' },
  box: { cat: 'Biscuit', message: 'A pastry box! Biscuit has claimed it as a new napkin fort.', icon: '▣', task: 'hiding in the pastry box' },
  cookie: { cat: 'Espresso', message: 'A fish-shaped cookie! Espresso is plotting something fishy.', icon: '◆', task: 'sneaking off with the fish cookie' },
  laptop: { cat: 'Miso', message: 'The laptop is warm. Miso has decided it is a chair now.', icon: '▰', task: 'sitting on the warm laptop' },
  spoon: { cat: 'Biscuit', message: 'A dangling spoon! Biscuit cannot resist the chaos.', icon: '✧', task: 'batting at the dangling spoon' },
};
const cooldownTasks = [
  { cat: 'Espresso', task: 'refilling the espresso beans', label: 'Refill the espresso beans', icon: '↻' },
  { cat: 'Mochi', task: 'cleaning the tables', label: 'Clean the tables', icon: '⌁' },
  { cat: 'Biscuit', task: 'restocking the napkins', label: 'Restock the napkins', icon: '≋' },
  { cat: 'Miso', task: 'wiping down the register', label: 'Wipe down the register', icon: '▤' },
];
const cafeUpgrades = {
  lights: { cost: 20, name: 'Fairy lights', roomClass: 'has-fairy-lights' },
  seating: { cost: 35, name: 'Plush seating', roomClass: 'has-plush-seating' },
  machine: { cost: 50, name: 'Espresso machine', roomClass: 'has-premium-machine' },
};
const ownedUpgrades = new Set();

const staff = {
  Miso: {
    distracted: true,
    task: 'sitting on the cash register',
    workingTask: 'running the register',
    distractionIcon: '▤',
    workingIcon: '◉',
    distractionLabel: 'Register seat',
    workingLabel: 'Cashier',
    activity: '',
  },
  Mochi: {
    distracted: true,
    coolingDown: false,
    task: 'sleeping in the pastry display',
    workingTask: 'serving pastries',
    distractionIcon: 'zZ',
    workingIcon: '▱',
    distractionLabel: 'Pastry nap',
    workingLabel: 'Pastry chef',
    activity: '',
  },
  Espresso: {
    distracted: true,
    coolingDown: false,
    task: 'knocking over a drink',
    workingTask: 'making drinks',
    distractionIcon: '!',
    workingIcon: '◒',
    distractionLabel: 'Drink tumbler',
    workingLabel: 'Drink maker',
    activity: '',
  },
  Biscuit: {
    distracted: true,
    task: 'stealing napkins',
    workingTask: 'serving customers',
    distractionIcon: '≋',
    workingIcon: '▤',
    distractionLabel: 'Napkin thief',
    workingLabel: 'Server',
    activity: '',
  },
};

const openingOrders = orders.innerHTML;
const openingPastryLabel = pastryDisplay.getAttribute('aria-label');
const servedCustomers = new Set();
const DAY_DURATION_MS = 120_000;
const KITCHEN_COOLDOWN_MS = 6_000;
const ORDERS_PER_COOLDOWN = 5;
const CAT_TREAT_BOOST_MS = 45_000;
const ORDER_INTERVAL_START_MS = 20_000;
const ORDER_INTERVAL_END_MS = 5_000;
const daytimeWalkSpots = [[6, 22], [21, 23], [36, 22], [51, 23], [66, 22], [80, 23]];
const picklesNightSpots = [[72, 21], [75, 24], [77, 22], [73, 26]];
const customerNames = ['Luna', 'Pip', 'Olive', 'Clover', 'Theo', 'Poppy', 'Nori', 'Mabel', 'Remy', 'Sunny'];
const customerLocations = ['Table by the window', 'Counter seat', 'Table by the plants', 'Booth by the door'];
const menuDrinks = ['Oat milk latte', 'Matcha latte', 'Honey cappuccino', 'Vanilla cold brew', 'Chai tea'];
const menuTreats = ['1 croissant', 'Strawberry cake', 'Lemon tart', '2 cinnamon buns', 'Blueberry muffin'];
const bedtimeSpots = {
  Miso: [2, 21],
  Mochi: [20, 21],
  Espresso: [38, 21],
  Biscuit: [56, 21],
  Pickles: [74, 21],
};
let tips = 0;
let servedOrderCount = 0;
let shiftMinutes = 0;
let toastTimeout;
let reminderInterval;
let reminderIndex = 0;
let shiftStartedAt;
let shiftTimer;
let kitchenCooldownTimer;
let kitchenCooldownEndsAt;
let catWalkTimer;
let picklesWalkTimer;
let orderArrivalTimer;
let nextOrderId = 2;
let picklesMessPending = false;
let cleanupStartTimer;
let cleanupFinishTimer;
let pawprintTimer;
let mochiHeistTimer;
let secretExcitementTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('is-visible');
  window.clearTimeout(toastTimeout);
  toastTimeout = window.setTimeout(() => toast.classList.remove('is-visible'), 2400);
}

function rotateShiftReminder() {
  shiftReminder.textContent = shiftReminders[reminderIndex];
  reminderIndex = (reminderIndex + 1) % shiftReminders.length;
  shiftReminder.classList.remove('reminder-flash');
  void shiftReminder.offsetWidth;
  shiftReminder.classList.add('reminder-flash');
}

function stopShiftReminders() {
  window.clearInterval(reminderInterval);
  reminderInterval = undefined;
}

function stopShiftTimer() {
  window.clearInterval(shiftTimer);
  shiftTimer = undefined;
  shiftStartedAt = undefined;
}

function isKitchenCoolingDown() {
  return Object.values(staff).some((cat) => cat.coolingDown);
}

function updateServeButtons() {
  const isCoolingDown = isKitchenCoolingDown();
  orders.querySelectorAll('.serve-button').forEach((button) => {
    button.disabled = isCoolingDown;
    button.replaceChildren(document.createTextNode(isCoolingDown ? 'Baristas on a short break' : 'Serve order'));
    if (!isCoolingDown) {
      const arrow = document.createElement('span');
      arrow.textContent = '→';
      button.append(arrow);
    }
  });
}

function updateUpgradeShop() {
  upgradeShop.querySelectorAll('.upgrade-item').forEach((button) => {
    const upgrade = cafeUpgrades[button.dataset.upgrade];
    if (!upgrade) return;
    const isOwned = ownedUpgrades.has(button.dataset.upgrade);
    button.disabled = isOwned || tips < upgrade.cost;
    button.classList.toggle('is-owned', isOwned);
    button.querySelector('.upgrade-cost-value').textContent = isOwned ? 'Owned' : String(upgrade.cost);
    button.querySelector('.upgrade-cost-label').textContent = isOwned ? '' : 'tips';
  });
}

function applyUpgradeVisuals() {
  Object.entries(cafeUpgrades).forEach(([id, upgrade]) => {
    roomWall.classList.toggle(upgrade.roomClass, ownedUpgrades.has(id));
  });
}

function purchaseUpgrade(id) {
  const upgrade = cafeUpgrades[id];
  if (!upgrade || ownedUpgrades.has(id)) return;
  if (tips < upgrade.cost) {
    showToast(`You need ${upgrade.cost - tips} more tips for ${upgrade.name}.`);
    return;
  }

  tips -= upgrade.cost;
  tipsDisplay.textContent = String(tips);
  ownedUpgrades.add(id);
  applyUpgradeVisuals();
  updateUpgradeShop();
  showToast(`${upgrade.name} added! Your café feels cozier.`);
}

function stopKitchenCooldown() {
  window.clearInterval(kitchenCooldownTimer);
  kitchenCooldownTimer = undefined;
  kitchenCooldownEndsAt = undefined;
  Object.keys(staff).forEach((name) => {
    if (!staff[name].coolingDown) return;
    staff[name].coolingDown = false;
    renderCat(name);
  });
  kitchenCooldown.classList.add('is-hidden');
  cooldownTaskDisplay.textContent = '';
  updateServeButtons();
}

function updateKitchenCooldown() {
  if (kitchenCooldownEndsAt === undefined) return;
  const remainingMs = kitchenCooldownEndsAt - Date.now();
  if (remainingMs <= 0) {
    stopKitchenCooldown();
    updateMood();
    return;
  }
  cooldownCountdown.textContent = String(Math.ceil(remainingMs / 1000));
}

function startKitchenCooldown(task) {
  stopKitchenCooldown();
  const cat = staff[task.cat];
  const cooldownDuration = cat.boostedUntil > Date.now() && !cat.distracted
    ? KITCHEN_COOLDOWN_MS / 2
    : KITCHEN_COOLDOWN_MS;
  kitchenCooldownEndsAt = Date.now() + cooldownDuration;
  cat.coolingDown = true;
  cat.cooldownIcon = task.icon;
  cat.cooldownTask = task.task;
  renderCat(task.cat);
  cooldownTaskDisplay.textContent = `${task.cat}: ${task.label}`;
  kitchenCooldown.classList.remove('is-hidden');
  updateServeButtons();
  updateKitchenCooldown();
  updateMood();
  kitchenCooldownTimer = window.setInterval(updateKitchenCooldown, 250);
}

function giveCatTreatBoost(name) {
  const cat = staff[name];
  window.clearTimeout(cat.boostTimer);
  cat.boostedUntil = Date.now() + CAT_TREAT_BOOST_MS;
  renderCat(name);
  cat.boostTimer = window.setTimeout(() => {
    cat.boostTimer = undefined;
    cat.boostedUntil = undefined;
    renderCat(name);
  }, CAT_TREAT_BOOST_MS);
}

function stopCatTreatBoosts() {
  Object.keys(staff).forEach((name) => {
    const cat = staff[name];
    window.clearTimeout(cat.boostTimer);
    cat.boostTimer = undefined;
    cat.boostedUntil = undefined;
    renderCat(name);
  });
}

function startShiftTimer() {
  stopShiftTimer();
  shiftStartedAt = Date.now();
  updateClock();
  shiftTimer = window.setInterval(updateClock, 1000);
}

function stopCatWandering() {
  window.clearInterval(catWalkTimer);
  catWalkTimer = undefined;
}

function stopOrderArrivals() {
  window.clearTimeout(orderArrivalTimer);
  orderArrivalTimer = undefined;
}

function stopPawprints() {
  window.clearTimeout(pawprintTimer);
  pawprintTimer = undefined;
  pawprintTrail.classList.add('is-hidden');
  pawprintTrail.classList.remove('pawprints-appear');
}

function showPawprints(left, bottom) {
  window.clearTimeout(pawprintTimer);
  pawprintTrail.style.left = `${Math.min(left + 4, 83)}%`;
  pawprintTrail.style.bottom = `${Math.min(bottom + 2, 42)}%`;
  pawprintTrail.classList.remove('is-hidden', 'pawprints-appear');
  void pawprintTrail.offsetWidth;
  pawprintTrail.classList.add('pawprints-appear');
  pawprintTimer = window.setTimeout(stopPawprints, 2000);
}

function wanderCat() {
  if (roomWall.classList.contains('is-after-hours')) return;

  const names = Object.keys(staff).filter((name) => (
    !document.querySelector(`.worker[data-cat="${name}"]`).classList.contains('is-cleaning')
  ));
  if (names.length === 0) return;
  const name = names[Math.floor(Math.random() * names.length)];
  const worker = document.querySelector(`.worker[data-cat="${name}"]`);
  const currentLeft = Number.parseFloat(worker.style.left);
  const destinations = daytimeWalkSpots.filter(([left]) => (
    Number.isNaN(currentLeft) || Math.abs(left - currentLeft) > 8
  ));
  const spots = destinations.length ? destinations : daytimeWalkSpots;
  const [left, bottom] = spots[Math.floor(Math.random() * spots.length)];
  moveCat(name, left, bottom);
  if (Math.random() < 0.3) showPawprints(left, bottom);
}

function startCatWandering() {
  stopCatWandering();
  catWalkTimer = window.setInterval(wanderCat, 5000);
}

function stopMochiHeist() {
  window.clearTimeout(mochiHeistTimer);
  mochiHeistTimer = undefined;
}

function startMochiHeist() {
  stopMochiHeist();
  mochiHeistTimer = window.setTimeout(() => {
    mochiHeistTimer = undefined;
    if (
      roomWall.classList.contains('is-after-hours')
      || !staff.Mochi.distracted
      || staff.Mochi.activity
      || Math.random() > 0.5
    ) return;

    pastryDisplay.classList.add('has-mochi-heist');
    pastryDisplay.setAttribute('aria-label', 'Pastry case with one croissant missing. Mochi may know what happened.');
    showToast('Mochi stole a croissant while dreaming. She denies everything.');
  }, 24_000 + Math.floor(Math.random() * 18_000));
}

function stopPicklesWandering() {
  window.clearInterval(picklesWalkTimer);
  picklesWalkTimer = undefined;
}

function wanderPickles() {
  if (!roomWall.classList.contains('is-after-hours')) return;

  const worker = document.querySelector('.worker-pickles');
  const currentLeft = Number.parseFloat(worker.style.left);
  const destinations = picklesNightSpots.filter(([left]) => (
    Number.isNaN(currentLeft) || Math.abs(left - currentLeft) > 1
  ));
  const spots = destinations.length ? destinations : picklesNightSpots;
  const [left, bottom] = spots[Math.floor(Math.random() * spots.length)];
  moveCat('Pickles', left, bottom);
}

function startPicklesWandering() {
  stopPicklesWandering();
  picklesWalkTimer = window.setInterval(wanderPickles, 4200);
}

function stopPicklesCleanup() {
  window.clearTimeout(cleanupStartTimer);
  window.clearTimeout(cleanupFinishTimer);
  cleanupStartTimer = undefined;
  cleanupFinishTimer = undefined;
  document.querySelector('.worker-biscuit').classList.remove('is-cleaning');
}

function startPicklesCleanup() {
  stopPicklesCleanup();
  if (!picklesMessPending) return;

  cleanupStartTimer = window.setTimeout(() => {
    cleanupStartTimer = undefined;
    if (roomWall.classList.contains('is-after-hours')) return;

    const cleaner = document.querySelector('.worker-biscuit');
    cleaner.classList.add('is-cleaning');
    cleaner.setAttribute('aria-label', "Biscuit, cleaning up Pickles' spill.");
    cleaner.querySelector('.worker-action').textContent = '▤';
    moveCat('Biscuit', 71, 20);
    showToast("Biscuit is cleaning up Pickles' spilled cups.");

    cleanupFinishTimer = window.setTimeout(() => {
      cleanupFinishTimer = undefined;
      if (roomWall.classList.contains('is-after-hours')) return;

      picklesMessPending = false;
      document.querySelector('.pickles-mess').classList.add('is-hidden');
      cleaner.classList.remove('is-cleaning');
      cleaner.style.left = '';
      cleaner.style.bottom = '';
      renderCat('Biscuit');
      showToast('Pickles left a mess, but the café is tidy again.');
    }, 4000);
  }, 3000);
}

function createOrderCard(
  customerName,
  location,
  drink,
  treat,
  id,
  { isSecret = false, isReturning = false, isUnhappy = false } = {},
) {
  const article = document.createElement('article');
  article.className = 'order-item';
  article.dataset.order = String(id);
  if (isSecret) article.classList.add('secret-order');
  if (isUnhappy) article.classList.add('unhappy-order');

  const customer = document.createElement('div');
  customer.className = 'order-customer';
  const avatar = document.createElement('span');
  avatar.className = `customer-avatar avatar-${id % 2 ? 'two' : 'one'}`;
  if (isUnhappy) avatar.classList.add('is-grumpy');
  if (isReturning) {
    avatar.classList.add('is-returning');
    const accessory = document.createElement('span');
    accessory.className = 'customer-accessory';
    accessory.setAttribute('aria-hidden', 'true');
    avatar.append(accessory);
  }
  const customerInfo = document.createElement('div');
  const name = document.createElement('b');
  name.textContent = customerName;
  const table = document.createElement('small');
  table.textContent = isReturning ? `Back again · ${location}` : location;
  customerInfo.append(name, table);
  const orderTime = document.createElement('span');
  orderTime.className = 'order-time';
  orderTime.textContent = '0:45';
  customer.append(avatar, customerInfo, orderTime);

  const details = document.createElement('div');
  details.className = 'order-detail';
  const drinkItem = document.createElement('span');
  drinkItem.textContent = drink;
  const treatItem = document.createElement('span');
  treatItem.textContent = treat;
  details.append(drinkItem, treatItem);
  if (isSecret) {
    const secretLabel = document.createElement('small');
    secretLabel.className = 'secret-order-label';
    secretLabel.textContent = 'SECRET MENU';
    details.append(secretLabel);
  } else if (isUnhappy) {
    const pickyLabel = document.createElement('small');
    pickyLabel.className = 'picky-order-label';
    pickyLabel.textContent = 'VERY PARTICULAR';
    details.append(pickyLabel);
  }

  const serveButton = document.createElement('button');
  serveButton.className = 'serve-button';
  serveButton.dataset.serve = String(id);
  serveButton.append(document.createTextNode('Serve order '));
  const arrow = document.createElement('span');
  arrow.textContent = '→';
  serveButton.append(arrow);

  article.append(customer, details, serveButton);
  return article;
}

function addRandomOrder() {
  if (shiftStartedAt === undefined || roomWall.classList.contains('is-after-hours')) return;

  const choose = (items) => items[Math.floor(Math.random() * items.length)];
  const isSecret = Math.random() < 0.06;
  const isUnhappy = !isSecret && Math.random() < 0.07;
  const isReturning = !isSecret && !isUnhappy && servedCustomers.size > 0 && Math.random() < 0.35;
  const customerName = isSecret
    ? 'Mackerel'
    : isUnhappy ? 'Grumble' : isReturning ? choose(Array.from(servedCustomers)) : choose(customerNames);
  const order = createOrderCard(
    customerName,
    isSecret ? 'Counter seat' : choose(customerLocations),
    isSecret ? 'Fishuccino' : choose(menuDrinks),
    isSecret ? '1 fish-shaped cookie' : choose(menuTreats),
    nextOrderId,
    { isSecret, isReturning, isUnhappy },
  );
  orders.append(order);
  nextOrderId += 1;
  orderCountDisplay.textContent = String(orders.querySelectorAll('.order-item').length);
  emptyOrders.classList.add('is-hidden');
  updateServeButtons();
  if (isSecret) {
    const espresso = document.querySelector('.worker-espresso');
    espresso.classList.add('is-secret-excited');
    window.clearTimeout(secretExcitementTimer);
    secretExcitementTimer = window.setTimeout(() => {
      espresso.classList.remove('is-secret-excited');
      secretExcitementTimer = undefined;
    }, 3500);
    showToast('A secret Fishuccino order! Espresso is suspiciously excited.');
  }
}

function scheduleNextOrder() {
  if (shiftStartedAt === undefined || roomWall.classList.contains('is-after-hours')) return;

  const progress = Math.min((Date.now() - shiftStartedAt) / DAY_DURATION_MS, 1);
  const interval = Math.round(ORDER_INTERVAL_START_MS - (
    (ORDER_INTERVAL_START_MS - ORDER_INTERVAL_END_MS) * progress
  ));
  orderArrivalTimer = window.setTimeout(() => {
    orderArrivalTimer = undefined;
    addRandomOrder();
    scheduleNextOrder();
  }, interval);
}

function startOrderArrivals() {
  stopOrderArrivals();
  scheduleNextOrder();
}

function startShiftReminders() {
  stopShiftReminders();
  reminderIndex = 0;
  rotateShiftReminder();
  reminderInterval = window.setInterval(rotateShiftReminder, 8000);
}

function setSidebarOpen(sidebar, toggle, isOpen) {
  sidebar.classList.toggle('is-collapsed', !isOpen);
  sidebar.setAttribute('aria-hidden', String(!isOpen));
  toggle.setAttribute('aria-expanded', String(isOpen));
}

function toggleSidebar(sidebar, toggle, otherSidebar, otherToggle) {
  const isOpening = toggle.getAttribute('aria-expanded') !== 'true';
  if (isOpening && window.matchMedia('(max-width: 760px)').matches) {
    setSidebarOpen(otherSidebar, otherToggle, false);
  }
  setSidebarOpen(sidebar, toggle, isOpening);
}

function updateClock() {
  if (shiftStartedAt === undefined) return;

  const elapsed = Math.min(Date.now() - shiftStartedAt, DAY_DURATION_MS);
  shiftMinutes = Math.floor(elapsed / (DAY_DURATION_MS / 60));
  const totalMinutes = 9 * 60 + shiftMinutes;
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  const displayHour = hours % 12 || 12;
  clockDisplay.textContent = `${String(displayHour).padStart(2, '0')}:${String(minutes).padStart(2, '0')} ${hours >= 12 ? 'PM' : 'AM'}`;
  if (elapsed >= DAY_DURATION_MS) closeCafe();
}

function updateMood() {
  const distractedCount = Object.values(staff).filter((cat) => cat.distracted || cat.coolingDown).length;
  moodDisplay.textContent = distractedCount === 0 ? 'Great' : distractedCount < 3 ? 'Good' : 'Frazzled';
}

function drawCatbook() {
  catbookGrid.replaceChildren();
  catbookEntries.forEach(({ name, detail, color }) => {
    const isUnlocked = unlockedCats.has(name);
    const card = document.createElement('article');
    card.className = `catbook-entry${isUnlocked ? '' : ' is-locked'}`;
    const portrait = document.createElement('span');
    portrait.className = `catbook-portrait roster-${color}`;
    portrait.setAttribute('aria-hidden', 'true');
    const copy = document.createElement('span');
    const title = document.createElement('b');
    title.textContent = isUnlocked ? name : '???';
    const description = document.createElement('small');
    description.textContent = isUnlocked ? detail : 'A secret visitor';
    copy.append(title, description);
    const stamp = document.createElement('i');
    stamp.textContent = isUnlocked ? '♡' : '· · ·';
    card.append(portrait, copy, stamp);
    catbookGrid.append(card);
  });
}

function openCatbook() {
  drawCatbook();
  catbookBackdrop.classList.remove('is-hidden');
  document.querySelector('#close-catbook').focus();
}

function closeCatbook() {
  catbookBackdrop.classList.add('is-hidden');
  document.querySelector('#open-catbook').focus();
}

function toggleMenuDoodle() {
  const isRevealed = wallMenu.classList.toggle('has-menu-doodle');
  wallMenu.setAttribute('aria-pressed', String(isRevealed));
  if (isRevealed) showToast('A tiny cat doodle, signed by the night shift.');
}

function renderCat(name) {
  const cat = staff[name];
  const isDistracted = cat.distracted || cat.coolingDown;
  const isBoosted = cat.boostedUntil > Date.now();
  document.querySelectorAll(`[data-cat="${name}"]`).forEach((element) => {
    const isWorker = element.classList.contains('worker');
    element.classList.toggle(isWorker ? 'distracted' : 'is-distracted', isDistracted);
    element.classList.toggle(isWorker ? 'working' : 'is-working', !isDistracted);
    element.classList.toggle('is-boosted', isBoosted);
    element.querySelector('.worker-action')?.replaceChildren(
      document.createTextNode(cat.coolingDown
        ? cat.cooldownIcon
        : cat.distracted ? (cat.activity ? cat.activityIcon : cat.distractionIcon) : cat.workingIcon),
    );
    if (isWorker) {
      const currentTask = cat.coolingDown
        ? cat.cooldownTask
        : cat.distracted ? (cat.activity || cat.task) : cat.workingTask;
      const boostStatus = isBoosted ? ' Energized by a treat, moving and working faster.' : '';
      element.setAttribute('aria-label', `${name}, ${currentTask}.${boostStatus} Click to refocus.`);
    } else {
      element.querySelector('small').textContent = cat.coolingDown
        ? cat.cooldownTask
        : cat.distracted ? (cat.activity ? cat.activityLabel : cat.distractionLabel) : cat.workingLabel;
    }
  });
}

function moveCat(name, left, bottom) {
  const worker = document.querySelector(`.worker[data-cat="${name}"]`);
  if (!worker) return;
  worker.style.left = `${left}%`;
  worker.style.bottom = `${bottom}%`;
  worker.classList.remove('cat-arrived');
  window.requestAnimationFrame(() => worker.classList.add('cat-arrived'));
}

function setCatOnTask(name) {
  if (roomWall.classList.contains('is-after-hours')) {
    showToast('The cats are tucked in for the night.');
    return;
  }

  const cat = staff[name];
  if (!cat) return;
  if (cat.coolingDown) {
    showToast(`${name} is busy ${cat.cooldownTask}.`);
    return;
  }
  if (!cat.distracted) {
    showToast(`${name} is already doing a pawsome job!`);
    return;
  }

  cat.distracted = false;
  cat.activity = '';
  renderCat(name);
  const workstations = {
    Miso: [28, 22],
    Mochi: [42, 21],
    Espresso: [60, 21],
    Biscuit: [10, 20],
  };
  moveCat(name, ...workstations[name]);
  updateMood();
  showToast(`${name} is back on task. Good gentle reminder!`);
}

function distractRandomCat() {
  const availableCats = Object.keys(staff).filter((name) => !staff[name].distracted && !staff[name].coolingDown);
  if (availableCats.length === 0 || !orders.querySelector('.order-item')) return;

  const name = availableCats[Math.floor(Math.random() * availableCats.length)];
  staff[name].distracted = true;
  renderCat(name);
  moveCat(name, 74, 20);
  updateMood();
  showToast(`Oh no! ${name} is ${staff[name].task} again. Give them a gentle reminder.`);
}

function closeCafe() {
  if (roomWall.classList.contains('is-after-hours')) return;

  const perfectShift = servedOrderCount > 0 && orders.querySelectorAll('.order-item').length === 0;
  stopKitchenCooldown();
  stopCatTreatBoosts();
  stopPawprints();
  stopMochiHeist();
  window.clearTimeout(secretExcitementTimer);
  secretExcitementTimer = undefined;
  document.querySelector('.worker-espresso').classList.remove('is-secret-excited');
  stopShiftReminders();
  stopShiftTimer();
  stopCatWandering();
  stopOrderArrivals();
  stopPicklesCleanup();
  setAfterHours(true);
  picklesMessPending = true;
  document.querySelector('.pickles-mess').classList.remove('is-hidden');
  headerCafeStatus.textContent = 'CLOSED';
  shiftLabel.innerHTML = '<span class="live-dot"></span> AFTER HOURS <span class="shift-divider">·</span> CLOSED';
  document.querySelector('.orders-heading .eyebrow').textContent = 'AFTER HOURS';
  orders.replaceChildren();
  orderCountDisplay.textContent = '0';
  emptyOrders.querySelector('b').textContent = 'Closed for the night';
  emptyOrders.querySelector('small').textContent = 'The cats deserve a little nap.';
  emptyOrders.classList.remove('is-hidden');
  document.querySelector('.worker-pickles').classList.remove('is-hidden');
  document.querySelector('.pickles-visit').classList.remove('is-hidden');
  startPicklesWandering();
  unlockedCats.add('Pickles');
  moodDisplay.textContent = 'Cozy';
  if (perfectShift) {
    shiftPhotoBackdrop.classList.remove('is-hidden');
    document.querySelector('#close-shift-photo').focus();
  } else {
    showToast('The café is closed! Pickles knocked over a couple of cups. The morning crew will clean up.');
  }
}

function closeShiftPhoto() {
  shiftPhotoBackdrop.classList.add('is-hidden');
  ordersToggle.focus();
}

function setAfterHours(isAfterHours) {
  roomWall.classList.toggle('is-after-hours', isAfterHours);
  document.querySelector('.room-door span').textContent = isAfterHours ? 'CLOSED' : 'OPEN';

  document.querySelectorAll('.worker').forEach((worker) => {
    const name = worker.dataset.cat;
    const isSleeping = isAfterHours && name !== 'Pickles';
    worker.classList.toggle('is-sleeping', isSleeping);
    worker.querySelector('.worker-cathead').classList.toggle(
      'sleepy',
      isSleeping || (!isAfterHours && (name === 'Mochi' || name === 'Pickles')),
    );
    if (worker.matches('button')) worker.disabled = isSleeping;

    if (isAfterHours) {
      moveCat(name, ...bedtimeSpots[name]);
      worker.querySelector('.worker-action').textContent = isSleeping ? 'zZ' : '!';
      worker.setAttribute(
        'aria-label',
        isSleeping ? `${name}, sleeping after hours.` : 'Pickles, knocking over cups after closing.',
      );
    } else if (name === 'Pickles') {
      worker.setAttribute('aria-label', 'Pickles, visiting after closing.');
    }

    if (!isAfterHours) {
      worker.style.left = '';
      worker.style.bottom = '';
    }
  });
}

function serveOrder(order) {
  if (!order || !order.isConnected || isKitchenCoolingDown()) return;

  const customerName = order.querySelector('.order-customer b').textContent;
  const isUnhappy = order.classList.contains('unhappy-order');
  if (!isUnhappy) servedCustomers.add(customerName);
  const distractedCount = Object.values(staff).filter((cat) => cat.distracted || cat.coolingDown).length;
  const reward = isUnhappy ? 0 : distractedCount === 0 ? 8 : 5;
  tips += reward;
  tipsDisplay.textContent = String(tips);
  updateUpgradeShop();
  order.remove();

  const remainingOrders = orders.querySelectorAll('.order-item').length;
  orderCountDisplay.textContent = String(remainingOrders);
  if (remainingOrders === 0) {
    emptyOrders.classList.remove('is-hidden');
  }
  moodDisplay.textContent = isUnhappy ? 'Frazzled' : distractedCount === 0 ? 'Great' : 'Good';
  showToast(isUnhappy
    ? `${customerName} hated the order. No tips this time!`
    : `${customerName} loved their order! +${reward} tips.`);
  servedOrderCount += 1;
  if (servedOrderCount % ORDERS_PER_COOLDOWN === 0) {
    const taskIndex = (Math.floor(servedOrderCount / ORDERS_PER_COOLDOWN) - 1) % cooldownTasks.length;
    startKitchenCooldown(cooldownTasks[taskIndex]);
  }
  const workingCats = Object.keys(staff).filter((name) => !staff[name].distracted && !staff[name].coolingDown);
  if (workingCats.length > 0) {
    const cat = workingCats[Math.floor(Math.random() * workingCats.length)];
    const spots = [[10, 20], [48, 20], [76, 20]];
    moveCat(cat, ...spots[Math.floor(Math.random() * spots.length)]);
  }
  window.setTimeout(distractRandomCat, 3500);
}

function useAttraction(button) {
  if (roomWall.classList.contains('is-after-hours')) {
    showToast('The cats are tucked in for the night.');
    return;
  }

  const itemName = button.dataset.item;
  const lure = attractions[itemName];
  if (!lure || button.disabled) return;

  const cat = staff[lure.cat];
  if (cat.coolingDown) {
    showToast(`${lure.cat} is busy ${cat.cooldownTask}.`);
    return;
  }
  cat.distracted = true;
  cat.activity = lure.task;
  cat.activityIcon = lure.icon;
  cat.activityLabel = `${lure.icon} ${lure.task}`;
  renderCat(lure.cat);
  giveCatTreatBoost(lure.cat);
  moveCat(lure.cat, 74, 20);
  button.disabled = true;
  button.classList.add('is-used');
  button.querySelector('i').textContent = '✓';
  updateMood();
  showToast(`${lure.cat} got a treat! Moving and working faster for ${CAT_TREAT_BOOST_MS / 1000} seconds.`);
}

function resetShift() {
  stopKitchenCooldown();
  stopCatTreatBoosts();
  stopPawprints();
  stopMochiHeist();
  window.clearTimeout(secretExcitementTimer);
  secretExcitementTimer = undefined;
  document.querySelector('.worker-espresso').classList.remove('is-secret-excited');
  pastryDisplay.classList.remove('has-mochi-heist');
  pastryDisplay.setAttribute('aria-label', openingPastryLabel);
  wallMenu.classList.remove('has-menu-doodle');
  wallMenu.setAttribute('aria-pressed', 'false');
  shiftPhotoBackdrop.classList.add('is-hidden');
  servedCustomers.clear();
  stopShiftReminders();
  stopShiftTimer();
  stopCatWandering();
  stopPicklesWandering();
  stopOrderArrivals();
  stopPicklesCleanup();
  setAfterHours(false);
  setSidebarOpen(staffSidebar, staffToggle, false);
  setSidebarOpen(ordersSidebar, ordersToggle, false);
  tips = 0;
  servedOrderCount = 0;
  shiftMinutes = 0;
  tipsDisplay.textContent = '0';
  updateUpgradeShop();
  applyUpgradeVisuals();
  moodDisplay.textContent = 'Frazzled';
  clockDisplay.textContent = '09:00 AM';
  shiftLabel.innerHTML = '<span class="live-dot"></span> MORNING SHIFT <span class="shift-divider">·</span> <span id="clock">09:00 AM</span>';
  clockDisplay = document.querySelector('#clock');
  headerCafeStatus.textContent = 'OPEN';
  orders.innerHTML = openingOrders;
  orderCountDisplay.textContent = String(orders.querySelectorAll('.order-item').length);
  emptyOrders.classList.add('is-hidden');
  emptyOrders.querySelector('b').textContent = 'All caught up!';
  emptyOrders.querySelector('small').textContent = 'The cats are stretching their paws around the café.';
  document.querySelector('.orders-heading .eyebrow').textContent = 'THE MORNING RUSH';
  nextOrderId = 2;
  document.querySelector('.worker-pickles').classList.add('is-hidden');
  document.querySelector('.pickles-visit').classList.add('is-hidden');

  Object.keys(staff).forEach((name) => {
    staff[name].distracted = true;
    staff[name].activity = '';
    renderCat(name);
  });
  document.querySelectorAll('.attraction-item').forEach((button) => {
    button.disabled = false;
    button.classList.remove('is-used');
    button.querySelector('i').textContent = '+';
  });
}

startButton.addEventListener('click', () => {
  welcomeScreen.classList.add('is-hidden');
  briefingScreen.classList.remove('is-hidden');
  briefingMascot.classList.remove('is-hidden');
  briefingMascot.classList.remove('mascot-arrive');
  void briefingMascot.offsetWidth;
  briefingMascot.classList.add('mascot-arrive');
  beginShiftButton.focus();
});

beginShiftButton.addEventListener('click', () => {
  resetShift();
  briefingScreen.classList.add('is-hidden');
  gameScreen.classList.remove('is-hidden');
  startShiftReminders();
  startShiftTimer();
  startCatWandering();
  startOrderArrivals();
  startMochiHeist();
  startPicklesCleanup();
  document.querySelector('[data-cat="Miso"].worker').focus();
});

backTitleButton.addEventListener('click', () => {
  briefingScreen.classList.add('is-hidden');
  welcomeScreen.classList.remove('is-hidden');
  briefingMascot.classList.add('is-hidden');
  briefingMascot.classList.remove('mascot-arrive');
  startButton.focus();
});

backButton.addEventListener('click', () => {
  stopKitchenCooldown();
  stopCatTreatBoosts();
  stopPawprints();
  stopMochiHeist();
  window.clearTimeout(secretExcitementTimer);
  secretExcitementTimer = undefined;
  document.querySelector('.worker-espresso').classList.remove('is-secret-excited');
  stopShiftReminders();
  stopShiftTimer();
  stopCatWandering();
  stopPicklesWandering();
  stopOrderArrivals();
  stopPicklesCleanup();
  setSidebarOpen(staffSidebar, staffToggle, false);
  setSidebarOpen(ordersSidebar, ordersToggle, false);
  gameScreen.classList.add('is-hidden');
  welcomeScreen.classList.remove('is-hidden');
  startButton.focus();
});

staffToggle.addEventListener('click', () => {
  toggleSidebar(staffSidebar, staffToggle, ordersSidebar, ordersToggle);
});
ordersToggle.addEventListener('click', () => {
  toggleSidebar(ordersSidebar, ordersToggle, staffSidebar, staffToggle);
});

document.querySelectorAll('.worker:not(.worker-pickles), .roster-cat:not(.pickles-visit)').forEach((element) => {
  element.addEventListener('click', () => setCatOnTask(element.dataset.cat));
});

orders.addEventListener('click', (event) => {
  const button = event.target.closest('.serve-button');
  if (button) serveOrder(button.closest('.order-item'));
});

document.querySelector('#open-catbook').addEventListener('click', openCatbook);
document.querySelector('#close-catbook').addEventListener('click', closeCatbook);
document.querySelector('#close-shift-photo').addEventListener('click', closeShiftPhoto);
document.querySelector('#close-shift-photo-button').addEventListener('click', closeShiftPhoto);
shiftPhotoBackdrop.addEventListener('click', (event) => {
  if (event.target === shiftPhotoBackdrop) closeShiftPhoto();
});
catbookBackdrop.addEventListener('click', (event) => {
  if (event.target === catbookBackdrop) closeCatbook();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    if (!shiftPhotoBackdrop.classList.contains('is-hidden')) closeShiftPhoto();
    else if (!catbookBackdrop.classList.contains('is-hidden')) closeCatbook();
  }
});
wallMenu.addEventListener('click', toggleMenuDoodle);
wallMenu.addEventListener('keydown', (event) => {
  if (event.key !== 'Enter' && event.key !== ' ') return;
  event.preventDefault();
  toggleMenuDoodle();
});
document.querySelectorAll('.attraction-item').forEach((button) => {
  button.addEventListener('click', () => useAttraction(button));
});
upgradeShop.addEventListener('click', (event) => {
  const button = event.target.closest('.upgrade-item');
  if (button) purchaseUpgrade(button.dataset.upgrade);
});

updateUpgradeShop();
applyUpgradeVisuals();
