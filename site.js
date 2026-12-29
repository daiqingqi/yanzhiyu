'use strict';

const wechat = 'Dyl20439';
const works = [
  {
    id: 'sunset-ring', title: '叼住黄昏', category: '动物',
    alt: '暖黄色的画布上，一只垂耳小黑狗侧着头，嘴里叼着一只彩色圆环',
    story: '“等太阳落下去，我们就回家。”她把圆环抛向草地。小黑狗叼着它跑回来，远处那轮夕阳恰好嵌在环里。她伸手去接，它却轻轻往后退了一步。原来，只要把太阳叼稳了，就还能再玩一会儿。'
  },
  {
    id: 'ribbon', title: '瓶口的红结', category: '花卉',
    alt: '系着红丝带的玻璃瓶里插着几枝玫瑰，一枝花横卧在桌面',
    story: '搬家的最后一晚，母亲从空柜子里翻出一截红丝带。那是女儿小时候扎辫子用的。她把它系在花瓶上，试了两次，手指还记得当年那个蝴蝶结。第二天，女儿抱着这瓶花，第一个走进了新家。'
  },
  {
    id: 'moon', title: '月亮的花店', category: '人物',
    alt: '银发女子坐在弯月上，长裙垂入脚下的玫瑰丛',
    story: '月亮上的花店只在夜里开门。有人托她送一束花给远方的人，却忘了写地址。她坐在月牙上想了想，拆开花束，沿着一扇扇亮灯的窗台，各放了一朵。那晚，有个人终于等到了回音。'
  },
  {
    id: 'snow', title: '一蓝一绿', category: '动物',
    alt: '一只蓝绿异瞳的白猫从暗色背景里仰起头',
    story: '小满给白猫画肖像，蓝铅笔刚涂完一只眼睛就断了。她只好拿起绿色的，刚要落笔，又不放心地凑近看了看。白猫也仰起脸来。原来这么多年，她头一回把它的眼睛画对了。'
  },
  {
    id: 'garden', title: '闭园以后', category: '人物',
    alt: '浅色半身雕像微微低头，四周簇拥着粉色与紫色的玫瑰',
    story: '园丁每晚落锁前，都要把那枝挨着雕像的玫瑰轻轻拨开，免得刺尖划伤石头的脸。清晨回来，花又贴在了她唇边。后来他在泥地上做了记号。花枝没动，倒是那张脸，一夜比一夜低。'
  },
  {
    id: 'falls', title: '水声里的话', category: '风物',
    alt: '山崖间白瀑直落，水面上一叶小舟靠近飞溅的浪花',
    story: '船到瀑布跟前，两个闹了别扭的孩子约好，趁水声最大时把心里话喊出来。谁也没听清对方喊了什么。回程的船刚靠岸，两人同时伸出手，要把口袋里最后一颗糖送给对方。'
  },
  {
    id: 'voyage', title: '第十三声钟响', category: '风物',
    alt: '蓝黄帆船驶过浪尖，鲸鱼游在花环与钟面上方',
    story: '钟敲过十二下，港口的船都睡了。只有一艘黄帆船还在等。等到鲸鱼从玫瑰上方游过，钟里才传出第十三声。那是海上多出来的一个小时，专门留给错过归期的人。'
  },
  {
    id: 'blossoms', title: '春分两色', category: '花卉',
    alt: '深红与浅粉的两朵花相向盛开，绿叶从右侧舒展开来',
    story: '姐妹俩分一盒颜料，姐姐挑走了红，妹妹只分到一点管口的余色。她往里调了许多白。傍晚，两人把画纸拼在一起，才发现同一株花上，一朵留着夕阳，一朵还带着早晨的雾。'
  },
  {
    id: 'thread', title: '松开的红线', category: '人物',
    alt: '羽翼下的大手垂下一缕红线，牵着仰望玫瑰的小小身影',
    story: '长着翅膀的人每天牵动红线，教小小的旅人走路。有一天，线松了。旅人独自走出很远，又折回来，怀里抱着一朵几乎和自己一样大的玫瑰。这回，换他踮起脚去够那只手。'
  },
  {
    id: 'nose', title: '再近一点', category: '动物',
    alt: '小狗凑近镜头，圆眼睛下是一枚乌黑发亮的大鼻子',
    story: '“再近一点。”她把相机支在长椅上，朝小狗招了招手。快门响过，照片里没有长椅，没有她，只有一枚湿漉漉的大鼻子。洗照片时，她偏偏把这一张放到了最大。'
  },
  {
    id: 'cat-pair', title: '数到三', category: '动物',
    alt: '两幅并排的猫咪头像，一只安静低头，另一只歪戴帽子眨眼吐舌',
    story: '照相馆的师傅说，数到三，谁都不许眨眼。左边那位从一数到三，连胡子都没动一下。右边那位在二和三之间，歪了帽子，眨了眼，还来得及吐个舌头。师傅笑得忘了收钱。'
  },
  {
    id: 'lantern', title: '灯下的小羊', category: '动物',
    alt: '纸上弯角的小羊抬起前蹄，飘带间透出金色、粉色和绿色的光',
    story: '停电的晚上，爷爷把一张剪了小羊的纸举到手电筒前。灯光从床头跑到墙角，小羊便驮着彩色的飘带翻过一座座枕头山。电来了，孩子悄悄伸出手，又把灯关了。'
  },
  {
    id: 'water-meter', title: '水表走了一圈', category: '风物',
    alt: '蓝色旧水表斜放在浅色纸面上，铜绿斑驳的表盖半开，露出红色指针',
    story: '老院子一直空着，水表上的红针却隔几天就挪一点。她以为管子漏了，特意赶早回去看。隔壁的婆婆正拎着水壶，给墙根那排葱浇水。“你妈临走时说，你回来吃面，少不了这一口。”'
  },
  {
    id: 'iris', title: '雨后翻页', category: '花卉',
    alt: '紫色鸢尾斜伸在青绿、明黄与粉紫交错的色块之间',
    story: '一场雨打湿了窗台上的画册。水沿着书脊往下淌，把前一页的晚霞洇进了后一页的池塘。等纸张晾干，那个总夹着书签的折角，开出了一朵深紫色的鸢尾。'
  }
];
const featured = ['blossoms', 'falls', 'moon', 'iris'];
const findWork = id => works.find(work => work.id === id);
const artPath = id => './assets/works/' + id + '.jpeg';
const $ = (selector, parent = document) => parent.querySelector(selector);
const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];
const icon = name => `<svg class="icon" aria-hidden="true"><use href="#${name}"/></svg>`;
const detail = $('#detail');
const zoom = $('#zoom');
const saved = $('#saved');
const consult = $('#consult');
const form = $('#brief');
const fields = form.elements;
const hero = $('.hero');
const nav = $('#nav');
const menu = $('.menu-button');
const dialogs = $$('dialog');
let slideIndex = 0;
let currentWork;
let filter = '全部';
let detailList = works;
let toastTimer;
let likes = new Set();
let persist = true;

try {
  const cached = JSON.parse(localStorage.getItem('yan-favorites') || '[]');
  if (Array.isArray(cached)) likes = new Set(cached.filter(findWork));
} catch { persist = false; }

function notify(message) {
  const toast = $('.toast');
  const currentDialog = [consult, detail, saved].find(d => d.open);
  (currentDialog || document.body).append(toast);
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2500);
}

function setMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? '收起导航' : '打开导航');
  $('use', menu).setAttribute('href', open ? '#x' : '#menu');
}
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
document.addEventListener('click', e => {
  if (!e.target.closest('.menu-button')) setMenu(false);
});

function updateNavigation() {
  const nearEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
  let active = 'home';
  for (const section of $$('main > section')) {
    if (section.getBoundingClientRect().top <= window.innerHeight * 0.32 || nearEnd) active = section.id;
  }
  for (const a of $$('a', nav)) {
    if (a.hash === '#' + active) a.setAttribute('aria-current', 'location');
    else a.removeAttribute('aria-current');
  }
  $('.header').classList.toggle('scrolled', window.scrollY > 20);
}
window.addEventListener('scroll', updateNavigation, { passive: true });
window.addEventListener('resize', () => {
  if (innerWidth > 900) setMenu(false);
  updateNavigation();
});

function stepSlide(direction) {
  slideIndex = (slideIndex + direction + featured.length) % featured.length;
  const work = findWork(featured[slideIndex]);
  let next = $(`.slide[data-id="${work.id}"]`);
  if (!next) {
    next = document.createElement('div');
    next.className = 'slide';
    next.dataset.id = work.id;
    next.innerHTML = `<img alt="${work.alt}" src="${artPath(work.id)}">`;
    $('#paintings').append(next);
  }
  $$('.slide').forEach(slide => {
    slide.classList.toggle('active', slide === next);
    slide.setAttribute('aria-hidden', String(slide !== next));
  });
  $('#number').textContent = '0' + (slideIndex + 1);
  hero.style.setProperty('--step', slideIndex);
  hero.dataset.slide = work.id;
  $('.caption').dataset.detail = work.id;
  $('#caption').innerHTML = `《${work.title}》<i></i>读故事`;
}
$$('[data-dir]').forEach(btn => btn.addEventListener('click', () => stepSlide(Number(btn.dataset.dir))));
function swipe(element, callback) {
  let start;
  element.addEventListener('touchstart', e => {
    start = e.touches.length === 1 ? e.touches[0] : null;
  }, { passive: true });
  element.addEventListener('touchend', e => {
    if (!start) return;
    const dx = start.clientX - e.changedTouches[0].clientX;
    const dy = start.clientY - e.changedTouches[0].clientY;
    if (Math.abs(dx) > 56 && Math.abs(dy) < Math.abs(dx) / 2) callback(Math.sign(dx));
    start = null;
  }, { passive: true });
}
swipe(hero, stepSlide);
swipe($('.art'), moveWork);

function heartLabel(work) {
  return (likes.has(work.id) ? '取消收藏' : '收藏') + '《' + work.title + '》';
}
function renderCards(container, list) {
  container.innerHTML = list.map(work => `
    <article class="piece" data-work="${work.id}">
      <button class="open-piece" data-detail="${work.id}" aria-haspopup="dialog">
        <span class="picture"><img src="${artPath(work.id)}" alt="${work.alt}" loading="lazy"></span>
        <span class="metadata"><span class="work-name">${work.title}</span><span class="medium">${work.category}<span class="read-story">读故事 ${icon('diagonal')}</span></span></span>
      </button>
      <button class="like icon-button" data-like="${work.id}" aria-label="${heartLabel(work)}" aria-pressed="${likes.has(work.id)}">${icon('heart')}</button>
    </article>`).join('');
}
function filteredWorks() {
  return works.filter(work => filter === '全部' || work.category === filter);
}
function refreshSaved() {
  $('.saved-link i').hidden = likes.size === 0;
  $('#saved-hint').textContent = !likes.size ? '还没有收藏。点击作品旁的爱心，把喜欢的风格留在这里。' :
    (persist ? '收藏仅保存在当前浏览器中。' : '当前浏览器仅支持本次访问期间收藏。');
  $('#browse').hidden = likes.size > 0;
  if (saved.open) renderCards($('#saved-gallery'), [...likes].map(findWork));
}
function toggleLike(id) {
  if (likes.has(id)) likes.delete(id);
  else likes.add(id);
  try { localStorage.setItem('yan-favorites', JSON.stringify([...likes])); }
  catch { persist = false; }
  $$(`[data-like="${id}"]`).forEach(el => {
    el.setAttribute('aria-pressed', String(likes.has(id)));
    el.setAttribute('aria-label', heartLabel(findWork(id)));
  });
  refreshSaved();
  notify(likes.has(id) ? '已加入收藏' : '已取消收藏');
}
$('.saved-link').addEventListener('click', () => {
  saved.showModal();
  refreshSaved();
});
$('#browse').addEventListener('click', () => {
  saved.close();
  $('.filters button').click();
  location.hash = 'works';
  $('#works').scrollIntoView();
});
$$('.filters button').forEach(btn => btn.addEventListener('click', () => {
  for (const b of $$('.filters button')) b.setAttribute('aria-pressed', b === btn);
  filter = btn.textContent;
  renderGallery();
}));

function displayWork(work) {
  currentWork = work;
  $('#work-title').textContent = work.title;
  $('#work-desc').textContent = work.story;
  $('#work-category').textContent = work.category + ' · 画中故事';
  $('#work-image').src = artPath(work.id);
  $('#work-image').alt = work.alt;
  const like = $('#work-like');
  like.dataset.like = work.id;
  like.setAttribute('aria-label', heartLabel(work));
  like.setAttribute('aria-pressed', likes.has(work.id));
  $('.detail-nav').hidden = detailList.length <= 1;
  if (!detail.open) detail.showModal();
  detail.scrollTop = 0;
}
function moveWork(direction) {
  const index = detailList.indexOf(currentWork);
  displayWork(detailList[(index + direction + detailList.length) % detailList.length]);
}
$$('[data-move]').forEach(btn => btn.addEventListener('click', () => moveWork(Number(btn.dataset.move))));
$('.art').addEventListener('click', () => {
  $('#large-image').src = artPath(currentWork.id);
  $('#large-image').alt = currentWork.alt;
  zoom.showModal();
});
$('#large-image').addEventListener('click', e => {
  const target = e.currentTarget;
  const x = e.offsetX / target.clientWidth;
  const y = e.offsetY / target.clientHeight;
  target.classList.toggle('magnified');
  const pane = $('.zoom-scroll');
  pane.scrollTo(target.clientWidth * x - pane.clientWidth / 2, target.clientHeight * y - pane.clientHeight / 2);
});
zoom.addEventListener('close', () => $('#large-image').classList.remove('magnified'));
dialogs.forEach(dialog => {
  dialog.addEventListener('click', e => {
    if (e.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => {
    const toast = $('.toast', dialog);
    if (toast) {
      toast.classList.remove('show');
      document.body.append(toast);
    }
  });
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
  if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
  const direction = e.key === 'ArrowRight' ? 1 : -1;
  if (detail.open && !zoom.open && !consult.open && !$('#manual').open) moveWork(direction);
  else if (hero.contains(document.activeElement) && !$('dialog[open]')) stepSlide(direction);
});

// The portfolio lists subjects. Only the customer selects a commission medium.
for (const work of works) fields.reference.add(new Option('《' + work.title + '》', work.id));

function startConsult(work) {
  if (work) fields.reference.value = work.id;
  consult.showModal();
  consult.scrollTop = 0;
}
$('#work-consult').addEventListener('click', () => startConsult(currentWork));
$$('.wx-number').forEach(el => el.textContent = wechat);

async function copyText(text, success) {
  try {
    await navigator.clipboard.writeText(text);
    notify(success);
  } catch {
    const area = $('#manual textarea');
    area.value = text;
    $('#manual').showModal();
    area.focus();
    area.select();
  }
}
form.addEventListener('submit', e => {
  e.preventDefault();
  const ref = findWork(fields.reference.value);
  const brief = [
    '你好，我想咨询颜之语的艺术品定制。',
    '艺术类别：' + fields.type.value,
    ref && '参考作品：《' + ref.title + '》',
    fields.idea.value.trim() && '定制想法：' + fields.idea.value.trim(),
    fields.budget.value.trim() && '预算范围：' + fields.budget.value.trim(),
    fields.deadline.value.trim() && '期望收到时间：' + fields.deadline.value.trim(),
    '请问可以介绍一下方案、报价和周期吗？'
  ].filter(Boolean).join('\n');
  copyText(brief, '需求单已复制，请粘贴到微信发送');
});
document.addEventListener('click', e => {
  const target = e.target.closest('button');
  if (!target) return;
  const data = target.dataset;
  if ('detail' in data) {
    detailList = saved.contains(target) ? [...likes].map(findWork) :
      hero.contains(target) ? featured.map(findWork) : $('#gallery').contains(target) ? filteredWorks() : works;
    displayWork(findWork(data.detail));
  } else if ('like' in data) toggleLike(data.like);
  else if ('close' in data) target.closest('dialog').close();
  else if ('wechat' in data) copyText(wechat, '微信号已复制，请在微信中添加好友');
  else if ('consult' in data) startConsult();
});

function renderGallery() {
  const gallery = $('#gallery');
  gallery.classList.toggle('complete', filter === '全部');
  renderCards(gallery, filteredWorks());
  if (filter === '全部') gallery.append($('#next-work').content.cloneNode(true));
}

renderGallery();
refreshSaved();
updateNavigation();

const linkedWork = findWork(new URLSearchParams(location.search).get('work'));
if (linkedWork) displayWork(linkedWork);
