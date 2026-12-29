'use strict';

const wechat = 'Dyl20439';
const works = [
  {
    id: 'coast', title: '海风来信', type: '油画', medium: '布面油画',
    alt: '落日照亮松树下的蓝色海湾与白帆',
    description: '松枝下留一片金色的海，远处只点一叶白帆。可以从一张旅行照片开始，选定想留住的季节与光线。'
  },
  {
    id: 'portrait', title: '凝望', type: '素描', medium: '炭笔素描',
    alt: '侧身垂眸的女子，散发以炭笔勾勒',
    description: '碎发掠过眉梢，光沿着鼻梁落下来。挑一张神态最像本人的照片，让目光和嘴角的细微变化成为画面的中心。'
  },
  {
    id: 'wood', title: '云中鹤', type: '镌刻', medium: '木质浮雕',
    alt: '深色木牌上展翅的鹤与流云',
    description: '羽翼顺着木纹舒展，流云在刀痕间起伏。可以把家人偏爱的花鸟、山水，刻成案头的一方小景。'
  },
  {
    id: 'paper', title: '双燕归', type: '剪纸', medium: '单色剪纸',
    alt: '朱红剪纸里两只燕子穿过繁花',
    description: '两只燕子穿过花枝，围出一个圆。可以把相识那一季的花、两个人的名字或纪念日藏进枝叶间。'
  },
  {
    id: 'peony', title: '春信', type: '油画', medium: '布面油画',
    alt: '油画中盛开的浅杏色牡丹，层层花瓣映着浓绿枝叶',
    description: '杏白的花瓣一层一层叠起，叶片里藏着深青。选一朵对你有意义的花，再依照家里的墙色与光线，调出属于它的颜色。'
  },
  {
    id: 'cat', title: '抬头的瞬间', type: '素描', medium: '铅笔素描',
    alt: '一只长毛猫抬头看向窗边的铅笔肖像',
    description: '一根翘起的胡须，眼睛里一点窗光。用几张日常照片，记下它听到你回家时特有的神情。'
  },
  {
    id: 'carving', title: '松间行舟', type: '镌刻', medium: '黄铜镌刻',
    alt: '黄铜圆牌上雕刻着远山、松树与一叶小舟',
    description: '远山、小舟和一棵迎风的松，收在一枚圆牌上。可以选取故乡的一段山脊，或把一句短短的祝福留在背面。'
  },
  {
    id: 'fish', title: '莲池有余', type: '剪纸', medium: '单色剪纸',
    alt: '两尾红色锦鲤游过镂空的莲叶',
    description: '鱼尾和莲叶在纸上相连，光从细小的鳞片间透过。适合把对新居、团圆或新一年的祝愿剪进一张红纸。'
  }
];
const featured = ['peony', 'portrait', 'carving', 'paper'];
const findWork = id => works.find(work => work.id === id);
const artPath = id => './assets/' + id + (featured.includes(id) ? '-detail' : '') + '.webp';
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
    next = document.createElement('picture');
    next.className = 'slide';
    next.dataset.id = work.id;
    next.innerHTML = `<source media="(max-width: 700px)" srcset="${artPath(work.id)}"><img alt="${work.alt}" src="./assets/${work.id}.webp">`;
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
  $('#caption').innerHTML = `《${work.title}》<i></i>${work.medium}`;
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
    <article class="piece">
      <button class="open-piece" data-detail="${work.id}" aria-haspopup="dialog">
        <span class="picture"><img src="./assets/thumbs/${work.id}.webp" alt="${work.alt}" loading="lazy"></span>
        <span class="metadata"><span class="work-name">${work.title}</span><span class="medium">${work.medium}</span></span>
      </button>
      <button class="like icon-button" data-like="${work.id}" aria-label="${heartLabel(work)}" aria-pressed="${likes.has(work.id)}">${icon('heart')}</button>
    </article>`).join('');
}
function filteredWorks() {
  return works.filter(work => filter === '全部' || work.type === filter);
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
  renderCards($('#gallery'), filteredWorks());
}));

function displayWork(work) {
  currentWork = work;
  $('#work-title').textContent = work.title;
  $('#work-desc').textContent = work.description;
  $('#work-category').textContent = work.medium;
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

function updateReferences(id) {
  const choices = works.filter(work => work.type === fields.type.value || fields.type.selectedIndex === 0);
  fields.reference.replaceChildren(new Option('暂无参考', ''));
  choices.forEach(w => fields.reference.add(new Option('《' + w.title + '》', w.id)));
  fields.reference.value = id || '';
}
function startConsult(work) {
  if (work) {
    fields.type.value = work.type;
    updateReferences(work.id);
  } else if (!fields.reference.options.length) {
    updateReferences();
  }
  consult.showModal();
  consult.scrollTop = 0;
}
fields.type.addEventListener('change', () => updateReferences());
fields.reference.addEventListener('change', () => {
  const work = findWork(fields.reference.value);
  if (work) {
    fields.type.value = work.type;
    updateReferences(work.id);
  }
});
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
      hero.contains(target) ? featured.map(findWork) : filteredWorks();
    displayWork(findWork(data.detail));
  } else if ('like' in data) toggleLike(data.like);
  else if ('close' in data) target.closest('dialog').close();
  else if ('wechat' in data) copyText(wechat, '微信号已复制，请在微信中添加好友');
  else if ('consult' in data) startConsult();
});

renderCards($('#gallery'), works);
refreshSaved();
updateNavigation();
