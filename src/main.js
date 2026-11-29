import './style.css'

/* ============================================================
 * 数据
 * ========================================================== */

const STUDENTS = [
  {
    id: 'zhang',
    name: '张小雨',
    short: '张',
    time: '09:00',
    piece: '《致爱丽丝》',
    page: '第3页',
    tags: ['识谱稳定', '左手薄弱'],
    level: '中级',
    mastered: '《致爱丽丝》片段',
    weakness: '左手旋律清晰度不足',
    lastClass: '右手稳定，左手分句需加强',
    plan: {
      focus: '左手单独慢练，第 1—4 小节分手重复，突出旋律音',
      direction: '左手中等力度，右手轻伴奏，注意乐句渐强',
      attention: '左手弹得更清楚，避免右手盖过左手',
      drills: '力度平衡练习、分句呼吸练习',
    },
    history: [
      { date: '11/26', text: '第 3 页左手分解和弦，加入分句呼吸' },
      { date: '11/19', text: '整曲通奏，标记第 9 小节渐强起点' },
      { date: '11/12', text: '识谱检查通过，开始处理左手旋律线' },
    ],
    videos: [
      { title: '左手伴奏慢练', date: '11/24' },
      { title: '全曲通奏', date: '11/26' },
    ],
    comment: '左手清晰度有进步，第 9 小节的渐强可以再早半拍进入。',
    aiNote: '左手声部独立度较上周提升，建议保持慢速分手练习，再逐步合手。',
    replied: true,
  },
  {
    id: 'wang',
    name: '王浩然',
    short: '王',
    time: '10:30',
    piece: '《车尔尼599》',
    page: '第18条',
    tags: ['节奏不稳', '右手漏音'],
    level: '中级',
    mastered: '《车尔尼599》第 15 条',
    weakness: '右手 4、5 指无力，快速跑动容易漏音',
    lastClass: '节奏偏快，右手尾音不够清晰',
    plan: {
      focus: '右手漏音专项：4、5 指独立抬起，逐个音落键',
      direction: '节拍器 60bpm 慢速对齐，先分手再合手',
      attention: '快速跑动时手腕放松，避免抢拍',
      drills: '右手漏音专项、节拍器慢速训练、分手慢练',
    },
    history: [
      { date: '11/27', text: '第 18 条分手练习，60bpm 对齐节拍器' },
      { date: '11/20', text: '右手 4、5 指独立训练，加入重音练习' },
      { date: '11/13', text: '第 15 条结课，开始第 18 条识谱' },
    ],
    videos: [{ title: '车尔尼599 第18条', date: '11/27' }],
    comment: '',
    aiNote: '右手 4、5 指在快速跑动中漏音 3 处，建议先做 60bpm 分解练习再合手。',
    replied: false,
  },
  {
    id: 'chen',
    name: '陈一诺',
    short: '陈',
    time: '15:00',
    piece: '《梦中的婚礼》',
    page: '第2页',
    tags: ['表现力好', '强弱层次不足'],
    level: '高级预备',
    mastered: '《梦中的婚礼》第 1 页',
    weakness: '强弱层次不足，结尾收束仓促',
    lastClass: '表现力很好，强弱对比可以更明显',
    plan: {
      focus: '渐强渐弱乐句处理，划分每一句的呼吸点',
      direction: '逐句对比强弱，结尾放慢收束',
      attention: '高潮前留白，避免整段音量一样',
      drills: '乐句层次梳理、结尾收束练习、音乐表情控制',
    },
    history: [
      { date: '11/28', text: '第 2 页强弱层次，结尾收束放慢' },
      { date: '11/21', text: '副歌段落力度对比，录制对比视频' },
      { date: '11/14', text: '第 1 页结课，进入第 2 页识谱' },
    ],
    videos: [
      { title: '梦中的婚礼 第2页', date: '11/25' },
      { title: '副歌段落', date: '11/26' },
      { title: '结尾收束', date: '11/28' },
    ],
    comment: '表现力很好，结尾再收一点会更完整。',
    aiNote: '强弱对比幅度偏小，建议把 p 段再放轻一档，结尾放慢 10%。',
    replied: true,
  },
  {
    id: 'liu',
    name: '刘子墨',
    short: '刘',
    time: '16:30',
    piece: '《巴赫小步舞曲》',
    page: '第1页',
    tags: ['音准需巩固', '合手紧张'],
    level: '初级进阶',
    mastered: '《巴赫小步舞曲》右手声部',
    weakness: '音准需巩固，合手容易紧张',
    lastClass: '单手稳定，合手速度偏慢',
    plan: {
      focus: '音准巩固：先慢速听辨，再落键',
      direction: '分声部练熟后，以 70% 速度合手',
      attention: '合手时肩颈放松，避免越弹越快',
      drills: '音准巩固练习、单手稳定性训练、声部平衡练习',
    },
    history: [
      { date: '11/28', text: '右手主题单独慢练，音准抽查通过' },
      { date: '11/25', text: '分声部练习，右手主题单独慢练' },
      { date: '11/18', text: '左手声部识谱，60bpm 单手练习' },
    ],
    videos: [{ title: '巴赫小步舞曲 右手主题', date: '11/28' }],
    comment: '音准比上周稳，合手再慢一点就好。',
    aiNote: '音准稳定性提升，合手时容易赶拍，建议以 70% 速度练习。',
    replied: true,
  },
]

const BOOKS = [
  {
    title: '《致爱丽丝》',
    composer: '贝多芬',
    era: '古典主义',
    level: '中级',
    student: '张小雨',
    studentId: 'zhang',
    status: '进行中',
    progress: 3,
    total: 5,
    unit: '页',
    note: '左手分解和弦与旋律的层次控制',
    pages: [
      { page: '第 1 页', note: '主题进入，右手旋律线先独立成型' },
      { page: '第 2 页', note: '左手分解和弦加入，注意低声部走向' },
      { page: '第 3 页', note: '第 9 小节渐强，右手轻伴奏' },
    ],
  },
  {
    title: '《车尔尼599》',
    composer: '车尔尼',
    era: '浪漫主义',
    level: '中级',
    student: '王浩然',
    studentId: 'wang',
    status: '进行中',
    progress: 18,
    total: 100,
    unit: '条',
    note: '右手跑动均匀，节拍稳定',
    pages: [
      { page: '第 15 条', note: '五指位置练习，已结课' },
      { page: '第 18 条', note: '4、5 指独立，60bpm 分手慢练' },
      { page: '第 21 条', note: '预备：三连音均匀度' },
    ],
  },
  {
    title: '《梦中的婚礼》',
    composer: '理查德·克莱德曼',
    era: '现代',
    level: '高级预备',
    student: '陈一诺',
    studentId: 'chen',
    status: '备赛',
    progress: 2,
    total: 4,
    unit: '页',
    note: '强弱层次与结尾收束',
    pages: [
      { page: '第 1 页', note: '主题陈述，旋律连贯优先' },
      { page: '第 2 页', note: '副歌段落，渐强渐弱对比' },
      { page: '第 3 页', note: '预备：高潮前的留白处理' },
    ],
  },
  {
    title: '《巴赫小步舞曲》',
    composer: '巴赫',
    era: '巴洛克',
    level: '初级进阶',
    student: '刘子墨',
    studentId: 'liu',
    status: '新曲',
    progress: 1,
    total: 2,
    unit: '页',
    note: '音准与声部平衡',
    pages: [
      { page: '第 1 页', note: '右手主题，分句与音准' },
      { page: '第 2 页', note: '预备：左手声部进入，注意声部平衡' },
    ],
  },
]

const EVENTS = [
  { title: '星海杯报名', detail: '截止 11/30', tag: '截止' },
  { title: '陈一诺备赛', detail: '《梦中的婚礼》', tag: '备赛' },
  { title: '模拟课', detail: '12/02 15:00', tag: '课程' },
]

/** 今日重点关注学生 */
const FOCUS = ['chen', 'wang']

const LESSON_NOTES = [
  { date: '11/28', student: '陈一诺', text: '调整第 2 页强弱处理，结尾收束放慢' },
  { date: '11/27', student: '王浩然', text: '车尔尼599 第 18 条，60bpm 分手慢练' },
  { date: '11/26', student: '张小雨', text: '左手旋律单独慢练，右手轻伴奏' },
]

const TEACHER = {
  name: '刘老师',
  role: '钢琴教师 · 教龄 12 年',
  intro: '主攻古典与浪漫主义时期作品，擅长把学情和练琴习惯拆成可执行的小练习。',
}

/* ============================================================
 * 状态与工具
 * ========================================================== */

const TAB_KEYS = ['home', 'students', 'books', 'practice', 'me']
const BOOK_KEYS = ['library', 'info', 'score', 'catalog']

function readHash() {
  const [tab, sub] = location.hash.replace(/^#/, '').split('/')
  return {
    tab: TAB_KEYS.includes(tab) ? tab : 'home',
    bookTab: BOOK_KEYS.includes(sub) ? sub : 'library',
  }
}

const initialHash = readHash()

const state = {
  tab: initialHash.tab,
  studentId: STUDENTS[0].id,
  replied: new Set(STUDENTS.filter((s) => s.replied).map((s) => s.id)),
  bookTab: initialHash.bookTab,
  settings: { remind: true, autoPlan: true },
}

let lastTab = null

const byId = (id) => STUDENTS.find((s) => s.id === id) || STUDENTS[0]
const isReplied = (s) => state.replied.has(s.id)
const isSubmitted = (s) => s.videos.length > 0

function todayText() {
  const d = new Date()
  const week = '日一二三四五六'[d.getDay()]
  return `${d.getMonth() + 1}月${d.getDate()}日 周${week}`
}

function counts() {
  const submitted = STUDENTS.filter(isSubmitted)
  const pending = submitted.filter((s) => !isReplied(s))
  const missing = STUDENTS.filter((s) => !isSubmitted(s))
  const videos = submitted.reduce((n, s) => n + s.videos.length, 0)
  const replied = STUDENTS.filter((s) => isSubmitted(s) && isReplied(s))
  return { submitted, pending, missing, videos, replied }
}

/** 下一节：按当前时刻取今天第一节还没开始的课；全部结束返回 null */
function nextLesson() {
  const now = new Date()
  const minutes = now.getHours() * 60 + now.getMinutes()
  return (
    STUDENTS.find((s) => {
      const [h, m] = s.time.split(':').map(Number)
      return h * 60 + m >= minutes
    }) || null
  )
}

const bookOf = (id) => BOOKS.find((b) => b.studentId === id) || null

/* ============================================================
 * 图标
 * ========================================================== */

const ICONS = {
  home: '<path d="M4 11.2 12 4.2l8 7v7.6a1.2 1.2 0 0 1-1.2 1.2h-4.4v-6H9.6v6H5.2A1.2 1.2 0 0 1 4 18.8Z"/>',
  students:
    '<circle cx="9.2" cy="8.4" r="3.2"/><path d="M3.6 19.6c0-3 2.5-5.2 5.6-5.2s5.6 2.2 5.6 5.2"/><circle cx="17.2" cy="9.4" r="2.3"/><path d="M16.2 15c2.3.3 4.1 2.1 4.1 4.3"/>',
  book: '<path d="M5 5.6c0-.9.7-1.6 1.6-1.6H11v14.4H6.6A1.6 1.6 0 0 1 5 16.8Z"/><path d="M19 5.6c0-.9-.7-1.6-1.6-1.6H13v14.4h4.4a1.6 1.6 0 0 0 1.6-1.6Z"/>',
  practice: '<circle cx="12" cy="12" r="8.3"/><path d="m8.6 12.2 2.2 2.2 4.6-4.7"/>',
  me: '<circle cx="12" cy="8.6" r="3.4"/><path d="M5.6 19.8c0-3.3 2.9-5.7 6.4-5.7s6.4 2.4 6.4 5.7"/>',
}

const TABS = [
  { key: 'home', label: '首页', icon: 'home' },
  { key: 'students', label: '学生', icon: 'students' },
  { key: 'books', label: '课本', icon: 'book' },
  { key: 'practice', label: '练习', icon: 'practice' },
  { key: 'me', label: '我的', icon: 'me' },
]

function icon(name) {
  return `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name]}</svg>`
}

/* ============================================================
 * 组件
 * ========================================================== */

function tagList(tags) {
  return tags.map((t) => `<span class="tag">${t}</span>`).join('')
}

function studentChips() {
  return STUDENTS.map(
    (s) => `
      <button class="chip ${s.id === state.studentId ? 'is-active' : ''}" data-student="${s.id}" type="button">
        ${s.name}
      </button>`,
  ).join('')
}

function factRow(label, value) {
  return `<div class="facts__row"><dt>${label}</dt><dd>${value}</dd></div>`
}

/* ---------- 首页 ---------- */

function overviewCard() {
  return `
    <article class="card card--overview">
      <p class="eyebrow">今日共</p>
      <p class="overview__number"><span>${STUDENTS.length}</span>位学生上课</p>
      <div class="overview__row">
        <span class="overview__label">重点关注</span>
        ${FOCUS.map(
          (id) =>
            `<button class="chip chip--warm" data-jump="students" data-student="${id}" type="button">${byId(id).name}</button>`,
        ).join('')}
      </div>
    </article>`
}

function scheduleCard() {
  const rows = STUDENTS.map(
    (s) => `
      <li class="schedule__row" data-jump="students" data-student="${s.id}">
        <span class="monogram">${s.short}</span>
        <span class="schedule__name">${s.name}</span>
        <span class="schedule__time">${s.time}</span>
        <span class="schedule__meta">${s.piece}${s.page} · 标签：${s.tags.join('、')}</span>
      </li>`,
  ).join('')

  return `
    <article class="card">
      <div class="card__head">
        <div>
          <h2 class="card__title">今日课表</h2>
          <p class="card__sub">09:00 — 16:30 · 点击查看该生档案</p>
        </div>
        <span class="pill">共 ${STUDENTS.length} 位</span>
      </div>
      <ul class="schedule">${rows}</ul>
    </article>`
}

function todoCard() {
  const { pending, missing } = counts()

  const row = (count, unit, label, tab, detail, doneText) => {
    const done = count === 0
    return `
      <li>
        <button class="todo ${done ? 'is-done' : ''}" ${done ? 'disabled' : `data-nav="${tab}"`} type="button">
          <span class="todo__count">${done ? '✓' : count}<small>${done ? '' : unit}</small></span>
          <span class="todo__text">
            <span class="todo__label">${label}</span>
            <span class="todo__detail">${done ? doneText : detail}</span>
          </span>
          ${done ? '' : '<span class="todo__arrow" aria-hidden="true">›</span>'}
        </button>
      </li>`
  }

  return `
    <article class="card">
      <div class="card__head">
        <div>
          <h2 class="card__title">今日待办</h2>
          <p class="card__sub">需要你处理的三件事</p>
        </div>
      </div>
      <ul class="todo-list">
        ${row(pending.length, '位', '练习待回复', 'practice', pending.map((s) => s.name).join('、') || '暂无', '全部已回复')}
        ${row(missing.length, '位', '练习未提交', 'practice', missing.map((s) => s.name).join('、') || '无', '全部已提交')}
        ${row(FOCUS.length, '位', '重点关注学生', 'students', FOCUS.map((id) => byId(id).name).join('、'), '暂无')}
      </ul>
    </article>`
}

function nextCard() {
  const s = nextLesson()

  if (!s) {
    return `
      <article class="card">
        <div class="card__head">
          <div>
            <h2 class="card__title">下一节课</h2>
            <p class="card__sub">今日课程已结束 · 明日见</p>
          </div>
        </div>
        <p class="next__empty">今天的课都上完了，记得把练习点评补完。</p>
      </article>`
  }

  const book = bookOf(s.id)
  return `
    <article class="card card--next">
      <div class="card__head">
        <div>
          <h2 class="card__title">下一节课</h2>
          <p class="card__sub">${s.piece}${s.page}${book ? ` · 进度 ${book.progress}/${book.total} ${book.unit}` : ''}</p>
        </div>
        <span class="next__time">${s.time}</span>
      </div>
      <div class="next__who">
        <span class="monogram">${s.short}</span>
        <span class="next__name">${s.name}</span>
        <span class="tag">${s.level}</span>
      </div>
      <p class="next__plan"><b>本节课重点</b>${s.plan.focus}</p>
      <button class="link-more" data-jump="students" data-student="${s.id}" type="button">查看完整备课 ›</button>
    </article>`
}

function eventsStrip() {
  const e = EVENTS[0]
  return `
    <article class="card card--strip">
      <span class="strip__label">赛事</span>
      <span class="strip__text">${e.title} · ${e.detail}</span>
      <button class="link-more" data-nav="me" type="button">查看全部 ›</button>
    </article>`
}

function homeView() {
  return `
    <div class="stack">
      ${overviewCard()}
      ${scheduleCard()}
      ${todoCard()}
      ${nextCard()}
      ${eventsStrip()}
    </div>`
}

/* ---------- 学生页 ---------- */

function studentsView() {
  const s = byId(state.studentId)

  const list = STUDENTS.map(
    (item) => `
      <button class="student-card ${item.id === state.studentId ? 'is-active' : ''}" data-student="${item.id}" type="button">
        <span class="student-card__top">
          <span class="monogram">${item.short}</span>
          <span class="student-card__name">${item.name}</span>
          <span class="student-card__level">${item.level}</span>
        </span>
        <span class="student-card__line">${item.piece}${item.page}</span>
        <span class="student-card__meta">上次课：${item.lastClass}</span>
      </button>`,
  ).join('')

  const history = s.history
    .map((h) => `<li><span class="history__date">${h.date}</span><span class="history__text">${h.text}</span></li>`)
    .join('')

  const book = bookOf(s.id)
  const practiceState = isReplied(s) ? '已回复' : '待回复'

  return `
    <header class="page-head">
      <div>
        <h2>学生</h2>
        <p>学情档案 · 备课建议 · 课堂历史</p>
      </div>
      <span class="pill">${STUDENTS.length} 位学生</span>
    </header>
    <div class="students-layout">
      <div class="students-list">${list}</div>
      <aside class="card card--detail">
        <div class="card__head">
          <div>
            <h3 class="card__title">${s.name} · 学情档案</h3>
            <p class="card__sub">${s.level} · ${s.piece}${s.page}</p>
          </div>
          <span class="state ${isReplied(s) ? 'state--done' : 'state--wait'}">${practiceState}</span>
        </div>
        <dl class="facts">
          ${factRow('学习程度', s.level)}
          ${factRow('已掌握曲目', s.mastered)}
          ${factRow('专属薄弱点', s.weakness)}
          ${factRow('周末练习视频', s.videos.length ? `${s.videos.length} 条已提交` : '尚未提交')}
          ${factRow('上次课堂表现', s.lastClass)}
        </dl>

        <p class="detail__label">曲目进度</p>
        ${
          book
            ? `<div class="detail-book">
                 <p class="detail-book__title">${book.title}${book.pages[0] ? '' : ''} <span>${book.progress}/${book.total} ${book.unit}</span></p>
                 <div class="progress"><span style="width:${Math.round((book.progress / book.total) * 100)}%"></span></div>
                 <button class="link-more" data-nav="books" type="button">课本详情 ›</button>
               </div>`
            : '<p class="detail__text">暂无在学曲目</p>'
        }

        <p class="detail__label">AI 备课建议</p>
        <ul class="plan">
          <li><b>本节课重点</b>${s.plan.focus}</li>
          <li><b>练习方向</b>${s.plan.direction}</li>
          <li><b>注意问题</b>${s.plan.attention}</li>
          <li><b>辅助训练</b>${s.plan.drills}</li>
        </ul>

        <p class="detail__label">练习状态</p>
        <p class="detail__text">
          ${s.videos.length ? `已提交 ${s.videos.length} 条 · ${practiceState}` : '本周尚未提交练习视频'}
          <button class="link-more" data-nav="practice" type="button">去练习页 ›</button>
        </p>

        <p class="detail__label">课堂历史</p>
        <ul class="history">${history}</ul>
      </aside>
    </div>`
}

/* ---------- 课本页 ---------- */

function booksView() {
  const tabs = [
    { key: 'library', label: '乐谱库' },
    { key: 'info', label: '曲目资料' },
    { key: 'score', label: '教学乐谱' },
    { key: 'catalog', label: '学习目录' },
  ]

  const seg = tabs
    .map(
      (t) =>
        `<button class="seg ${state.bookTab === t.key ? 'is-active' : ''}" data-book-tab="${t.key}" type="button">${t.label}</button>`,
    )
    .join('')

  let body = ''

  if (state.bookTab === 'library') {
    body = `<div class="book-grid">${BOOKS.map(
      (b) => `
      <article class="card book-card">
        <div class="book-card__head">
          <h3 class="book-card__title">${b.title}</h3>
          <span class="tag ${b.status === '备赛' ? 'tag--gold' : ''}">${b.status}</span>
        </div>
        <p class="book-card__meta">${b.composer} · ${b.level}</p>
        <p class="book-card__tags">${byId(b.studentId).tags.map((t) => `<span class="tag">${t}</span>`).join('')}</p>
        <div class="progress"><span style="width:${Math.round((b.progress / b.total) * 100)}%"></span></div>
        <p class="book-card__foot">
          ${b.student} · 进度 ${b.progress}/${b.total} ${b.unit}
          <button class="link-more" data-jump="students" data-student="${b.studentId}" type="button">学生档案 ›</button>
        </p>
      </article>`,
    ).join('')}</div>`
  }

  if (state.bookTab === 'info') {
    body = `<div class="card list-card">${BOOKS.map(
      (b) => `
      <article class="info-row">
        <h3 class="info-row__title">${b.title}</h3>
        <p class="info-row__meta">${b.composer} · ${b.era} · ${b.level}</p>
        <p class="info-row__note">教学要点：${b.note}</p>
      </article>`,
    ).join('')}</div>`
  }

  if (state.bookTab === 'score') {
    body = `<div class="card list-card">${BOOKS.map(
      (b) => `
      <article class="score-row">
        <h3 class="score-row__title">${b.title}</h3>
        <ul class="score-row__pages">
          ${b.pages.map((p) => `<li><span>${p.page}</span><span>${p.note}</span></li>`).join('')}
        </ul>
      </article>`,
    ).join('')}</div>`
  }

  if (state.bookTab === 'catalog') {
    const groups = [
      { level: '初级进阶', books: BOOKS.filter((b) => b.level === '初级进阶') },
      { level: '中级', books: BOOKS.filter((b) => b.level === '中级') },
      { level: '高级预备', books: BOOKS.filter((b) => b.level === '高级预备') },
    ]
    body = `<div class="card list-card">${groups
      .map(
        (g) => `
      <article class="catalog-group">
        <h3 class="catalog-group__title">${g.level}</h3>
        <ul>${g.books.map((b) => `<li><span>${b.title}</span><span>${b.student} · ${b.progress}/${b.total} ${b.unit}</span></li>`).join('')}</ul>
      </article>`,
      )
      .join('')}</div>`
  }

  return `
    <header class="page-head">
      <div>
        <h2>课本</h2>
        <p>乐谱库 · 曲目资料 · 教学乐谱 · 学习目录</p>
      </div>
      <span class="pill">4 本曲目</span>
    </header>
    <div class="segmented">${seg}</div>
    ${body}`
}

/* ---------- 练习页 ---------- */

function practiceView() {
  const { submitted, pending, missing, videos, replied } = counts()

  const rows = STUDENTS.map((s) => {
    const status = !isSubmitted(s) ? '未提交' : isReplied(s) ? '已回复' : '待回复'
    const stateClass = !isSubmitted(s) ? 'state--miss' : isReplied(s) ? 'state--done' : 'state--wait'

    const videosHtml = s.videos.length
      ? s.videos.map((v) => `<li><span>${v.title}</span><span class="mono-meta">${v.date}</span></li>`).join('')
      : '<li class="muted">本周还没有提交练习视频</li>'

    return `
      <article class="card practice-row">
        <div class="practice-row__head">
          <span class="monogram">${s.short}</span>
          <div class="practice-row__who">
            <span class="practice-row__name">${s.name}</span>
            <span class="practice-row__meta">${s.piece}${s.page}</span>
          </div>
          <span class="state ${stateClass}">${status}</span>
          ${!isReplied(s) && isSubmitted(s) ? `<button class="btn btn--ghost btn--sm" data-reply="${s.id}" type="button">标记已回复</button>` : ''}
        </div>
        <div class="practice-row__body">
          <div>
            <p class="mini-label">练习视频</p>
            <ul class="mini-list">${videosHtml}</ul>
          </div>
          <div>
            <p class="mini-label">老师评语</p>
            <p class="mini-text">${s.comment || '— 还没有写评语'}</p>
            <p class="mini-label">AI 练习点评</p>
            <p class="mini-text">${s.aiNote}</p>
            <p class="mini-label">本周薄弱点</p>
            <p class="mini-text">${s.weakness}</p>
          </div>
        </div>
      </article>`
  }).join('')

  return `
    <header class="page-head">
      <div>
        <h2>练习</h2>
        <p>练习视频 · 提交状态 · 老师评语</p>
      </div>
      <span class="pill">本周 ${videos} 条</span>
    </header>
    <div class="stat-strip">
      <div class="stat"><span class="stat__num">${submitted.length}</span><span class="stat__label">位已提交</span></div>
      <div class="stat"><span class="stat__num">${pending.length}</span><span class="stat__label">位待回复</span></div>
      <div class="stat"><span class="stat__num">${replied.length}</span><span class="stat__label">位已回复</span></div>
      <a class="stat stat--link" href="./piano.html">
        <span class="stat__num">→</span>
        <span class="stat__label">音阶练习</span>
      </a>
    </div>
    <div class="practice-page">${rows}</div>`
}

/* ---------- 我的页 ---------- */

function meView() {
  const notes = LESSON_NOTES.map(
    (n) => `<li><span class="history__date">${n.date}</span><span class="history__text"><b>${n.student}</b> · ${n.text}</span></li>`,
  ).join('')

  const toggle = (key, label, desc) => `
    <div class="setting">
      <div>
        <p class="setting__label">${label}</p>
        <p class="setting__desc">${desc}</p>
      </div>
      <button class="switch ${state.settings[key] ? 'is-on' : ''}" data-setting="${key}" type="button" aria-pressed="${state.settings[key]}">
        <span></span>
      </button>
    </div>`

  return `
    <header class="page-head">
      <div>
        <h2>我的</h2>
        <p>个人资料 · 数据汇总 · 备课记录</p>
      </div>
      <span class="pill">刘老师</span>
    </header>
    <div class="grid grid--me">
      <article class="card profile">
        <span class="monogram monogram--lg">刘</span>
        <h3 class="profile__name">${TEACHER.name}</h3>
        <p class="profile__role">${TEACHER.role}</p>
        <p class="profile__intro">${TEACHER.intro}</p>
      </article>
      <article class="card stats-card">
        <div class="card__head"><h3 class="card__title">数据汇总</h3></div>
        <div class="stat-grid">
          <div class="stat"><span class="stat__num">12</span><span class="stat__label">本周课时</span></div>
          <div class="stat"><span class="stat__num">8</span><span class="stat__label">已点评</span></div>
          <div class="stat"><span class="stat__num">18</span><span class="stat__label">备课记录</span></div>
          <div class="stat"><span class="stat__num">4</span><span class="stat__label">在读学生</span></div>
        </div>
      </article>
      <article class="card events-card">
        <div class="card__head"><h3 class="card__title">比赛档案</h3></div>
        <ul class="events">${EVENTS.map(
          (e) =>
            `<li class="event"><span class="event__title">${e.title}</span><span class="event__detail">${e.detail}</span><span class="tag tag--gold">${e.tag}</span></li>`,
        ).join('')}</ul>
      </article>
      <article class="card history-card">
        <div class="card__head"><h3 class="card__title">备课记录</h3></div>
        <ul class="history">${notes}</ul>
      </article>
      <article class="card settings-card">
        <div class="card__head"><h3 class="card__title">设置</h3></div>
        ${toggle('remind', '课前提醒', '上课前 30 分钟提醒当天的学生与曲目')}
        ${toggle('autoPlan', '自动生成备课建议', '根据学情变化自动刷新 AI 备课建议')}
      </article>
    </div>`
}

/* ============================================================
 * 渲染
 * ========================================================== */

const VIEWS = {
  home: homeView,
  students: studentsView,
  books: booksView,
  practice: practiceView,
  me: meView,
}

function renderTopbar() {
  const greeting =
    state.tab === 'home'
      ? '<p class="topbar__greeting">刘老师，今天的课程安排准备好了吗？</p>'
      : '<p class="topbar__greeting topbar__greeting--quiet">AI 魔镜 · 钢琴教学助手</p>'

  document.querySelector('#topbar').innerHTML = `
    <div class="brand">
      <h1 class="brand__title">刘老师钢琴教学助手</h1>
      <span class="brand__sub">AI 魔镜</span>
    </div>
    ${greeting}
    <div class="topbar__meta">
      <span class="date">${todayText()}</span>
      <span class="dot" title="3 条待办"></span>
    </div>`
}

function renderTabbar() {
  document.querySelector('#tabbar').innerHTML = TABS.map(
    (t) => `
      <button class="tab ${state.tab === t.key ? 'is-active' : ''}" data-nav="${t.key}" type="button" aria-current="${state.tab === t.key}">
        ${icon(t.icon)}
        <span class="tab__label">${t.label}</span>
      </button>`,
  ).join('')
}

function render() {
  renderTopbar()

  const view = document.querySelector('#view')
  view.innerHTML = VIEWS[state.tab]()
  renderTabbar()

  if (lastTab !== state.tab) {
    view.classList.remove('is-switch')
    void view.offsetWidth
    view.classList.add('is-switch')
    lastTab = state.tab
  }
}

/* ============================================================
 * 交互
 * ========================================================== */

document.addEventListener('click', (event) => {
  const nav = event.target.closest('[data-nav]')
  if (nav) {
    const next = `#${nav.dataset.nav}`
    if (location.hash === next) render()
    else location.hash = next
    window.scrollTo({ top: 0 })
    return
  }

  const jump = event.target.closest('[data-jump]')
  if (jump) {
    if (jump.dataset.student) state.studentId = jump.dataset.student
    const next = `#${jump.dataset.jump}`
    if (location.hash === next) render()
    else location.hash = next
    return
  }

  const student = event.target.closest('[data-student]')
  if (student) {
    state.studentId = student.dataset.student
    render()
    return
  }

  const bookTab = event.target.closest('[data-book-tab]')
  if (bookTab) {
    const next = `#books/${bookTab.dataset.bookTab}`
    if (location.hash === next) render()
    else location.hash = next
    return
  }

  const reply = event.target.closest('[data-reply]')
  if (reply) {
    state.replied.add(reply.dataset.reply)
    render()
    return
  }

  const setting = event.target.closest('[data-setting]')
  if (setting) {
    const key = setting.dataset.setting
    state.settings[key] = !state.settings[key]
    render()
  }
})

window.addEventListener('hashchange', () => {
  const next = readHash()
  state.tab = next.tab
  if (next.tab === 'books') state.bookTab = next.bookTab
  render()
})

render()
