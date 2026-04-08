const STORAGE_KEY = "ndico-90day-dashboard-state-v1";
const DAY_COUNT = 90;

const positionProblems = [
  "일은 했는데 못해 보임",
  "보고서/PPT가 촌스러움",
  "상세페이지/랜딩페이지를 못 만듦",
  "영상/썸네일을 어설프게 만듦",
];

const playlists = [
  {
    title: "직장인 비주얼 치트키",
    description: "보고서, PPT, 문서 시각화",
  },
  {
    title: "팔리는 상세페이지 구조",
    description: "상세페이지, 전환 문구, 배치",
  },
  {
    title: "랜딩페이지/홈페이지 실전",
    description: "첫 화면, CTA, 구성 순서",
  },
  {
    title: "어쩌다 영상담당자 생존법",
    description: "캡컷, 자막, 편집, B-roll, 썸네일",
  },
  {
    title: "AI 실무 치트키",
    description: "챗GPT + 캔바 + 캡컷 조합",
  },
  {
    title: "은디코 템플릿 사용법",
    description: "무료자료, 유료템플릿 설명",
  },
];

const frameworkSteps = [
  "문제 제기",
  "왜 그런지 해석",
  "실전 수정",
  "전/후 비교",
  "복붙 자료 제공",
];

const siteMap = [
  "홈",
  "무료 자료실",
  "템플릿",
  "실무 글",
  "전후 비교",
  "서비스",
  "소개",
];

const products = [
  {
    title: "상품 1. 상세페이지 스타터팩",
    items: ["캔바 템플릿 3종", "문구 구조 PDF", "첫 화면 체크리스트"],
  },
  {
    title: "상품 2. 비주얼 치트키 스타터팩",
    items: [
      "한 장 보고서 템플릿",
      "상세페이지 구조",
      "썸네일 문장 공식",
      "포트폴리오 섹션 가이드",
    ],
  },
];

const metrics = [
  {
    title: "롱폼 유지 구간",
    description: "어디서 이탈하는지 보고 다음 영상 구조를 조정합니다.",
  },
  {
    title: "댓글의 질",
    description: "좋아요보다 '이거 필요해요', '템플릿 있나요?'가 중요합니다.",
  },
  {
    title: "무료자료 다운로드 수",
    description: "영상이 실제 이메일 전환으로 이어지는지 확인합니다.",
  },
  {
    title: "이메일 오픈/클릭",
    description: "무료자료 유입과 후속 메일 흐름이 살아있는지 체크합니다.",
  },
  {
    title: "유료상품 클릭 수",
    description: "판매 전이라도 클릭이 나오면 방향은 맞습니다.",
  },
];

const dailyRoutine = {
  1: [
    "댓글, DM, 커뮤니티 반응 확인",
    "이번 주 롱폼 주제 확정",
    "제목 후보 3개 만들기",
  ],
  2: [
    "스크립트 작성",
    "블로그 골격 같이 작성",
    "무료자료/유료상품 연결 포인트 결정",
  ],
  3: ["촬영", "썸네일 초안 2개 제작"],
  4: ["롱폼 업로드", "블로그 업로드", "이메일 발송", "커뮤니티 글 1개"],
  5: ["롱폼에서 쇼츠 1개 추출", "릴스 1개 업로드", "댓글 고정/링크 정리"],
  6: ["쇼츠 1개", "커뮤니티 글 1개", "후기/전후 자료 정리"],
  0: ["쇼츠 1개", "다음 주 주제 후보 수집", "숫자 확인"],
};

const weeklyPlans = [
  {
    week: 1,
    month: 1,
    focus: "채널의 첫인상 완성",
    goal: "은디코가 누군지 각인시키기",
    tasks: [
      "채널아트, 프로필, 소개글 고정",
      "자사몰 랜딩페이지 1장 완성",
      "무료자료 1호 제작",
      "플레이리스트 6개 세팅",
    ],
    longform: "일한 만큼 인정받고 싶다면, 포장부터 바꾸세요",
    shorts: [
      "상사가 PPT에서 먼저 보는 것",
      "캔바 티 나는 이유 1가지",
      "줄글 보고서가 안 읽히는 이유",
    ],
    blog: "열심히 했는데 못해 보이는 사람들의 공통점",
    leadMagnet: "보고서 한 장 정리 공식 PDF",
    cta: "설명란에서 무료자료 받기",
  },
  {
    week: 2,
    month: 1,
    focus: "가장 쉬운 문제 하나를 해결해주기",
    goal: "PPT 구조 문제를 해결하는 신뢰 만들기",
    tasks: [],
    longform: "촌스러운 PPT가 티 나는 이유 5가지",
    shorts: ["제목 줄 길이 줄이는 법", "여백만 바꿔도 달라지는 이유", "색을 많이 쓰면 망하는 이유"],
    blog: "디자인 감각보다 먼저 잡아야 할 PPT 구조",
    community: "제일 자주 만드는 결과물은 무엇인가요? PPT / 상세페이지 / 썸네일 / 영상",
    cta: "무료자료 계속 연결",
  },
  {
    week: 3,
    month: 1,
    focus: "초보도 따라 할 수 있는 빠른 승리 제공",
    goal: "캔바 초보용 진입 장벽을 낮추기",
    tasks: ["무료자료 보강: 캔바 표지 템플릿 1종"],
    longform: "캔바로 보고서 표지 10분 만에 정리하는 법",
    shorts: [
      "표지에 꼭 들어가야 할 3가지",
      "캔바 초보가 많이 넣는 불필요 요소",
      "제목/부제 배치 공식",
    ],
    blog: "표지는 예쁘게보다 정리되게",
    cta: "템플릿 받아서 바로 복붙해보세요",
  },
  {
    week: 4,
    month: 1,
    focus: "은디코 대표 콘텐츠 하나 만들기",
    goal: "대표 시그니처 주제를 고정하기",
    tasks: ["라이브 1회: 구독자 자료 1개 즉석 리디자인", "월말 체크: 댓글 단어/템플릿 반응/저장·공유 주제 파악"],
    longform: "팀장님이 좋아하는 한 장 보고서 구조",
    shorts: ["한 장 보고서 제목 공식", "결론 먼저 쓰는 이유", "도표는 어디까지 넣어야 하나"],
    blog: "한 장 보고서는 요약이 아니라 설계다",
  },
  {
    week: 5,
    month: 2,
    focus: "부업/판매형 콘텐츠로 넓히기",
    goal: "상세페이지 문제 해결자로 포지셔닝",
    tasks: ["무료자료 2호: 상세페이지 첫 화면 체크리스트"],
    longform: "상세페이지 첫 화면, 이 순서로 짜면 됩니다",
    shorts: [
      "첫 화면에서 빠지면 안 되는 요소",
      "상세페이지 제목 공식",
      "고객이 바로 이탈하는 첫 화면 특징",
    ],
    blog: "상세페이지 첫 화면은 설명보다 설득",
    cta: "무료 체크리스트 다운로드",
  },
  {
    week: 6,
    month: 2,
    focus: "홈페이지/랜딩페이지 전문성 보여주기",
    goal: "웹 전환 구조 전문가 느낌 만들기",
    tasks: [],
    longform: "랜딩페이지 첫 화면에 꼭 있어야 할 3가지",
    shorts: [
      "CTA 버튼 문구 바꾸는 법",
      "첫 화면에서 스크롤을 유도하는 요소",
      "서비스 소개가 어려운 이유",
    ],
    blog: "랜딩페이지는 예쁜 화면이 아니라 흐름이다",
    community: "랜딩페이지/상세페이지 중 더 어려운 것 투표",
    cta: "무료 체크리스트 유지",
  },
  {
    week: 7,
    month: 2,
    focus: "영상 쪽 진입점 만들기",
    goal: "어쩌다 영상담당자 수요를 끌어오기",
    tasks: ["다음 주 썸네일/영상 템플릿 예고"],
    longform: "갑자기 홍보영상 맡았을 때 캡컷으로 버티는 법",
    shorts: ["영상 초반 3초 정리법", "자막이 촌스러워지는 이유", "화면 전환 과하면 망하는 이유"],
    blog: "어쩌다 영상담당자가 가장 먼저 버려야 할 것",
  },
  {
    week: 8,
    month: 2,
    focus: "첫 유료 템플릿 출시",
    goal: "콘텐츠에서 첫 상품으로 연결하기",
    tasks: [
      "첫 유료 상품 출시: 은디코 상세페이지 스타터팩",
      "라이브 1회: 썸네일/상세페이지 피드백",
      "월말 체크: 이메일 전환 높은 주제와 서비스 문의 확인",
    ],
    longform: "썸네일, 왜 나는 촌스럽고 남은 클릭될까",
    shorts: ["썸네일 문장 줄이기", "얼굴 없어도 클릭되는 썸네일", "글자 크기보다 중요한 것"],
    blog: "썸네일은 디자인이 아니라 선택 유도",
  },
  {
    week: 9,
    month: 3,
    focus: "포트폴리오/개인브랜딩 수요 잡기",
    goal: "개인 브랜딩 실무 수요 확장",
    tasks: ["무료자료 3호: 포트폴리오 섹션 구성 체크리스트"],
    longform: "PDF 대신 노션/우피/아임웹으로 포트폴리오 만드는 법",
    shorts: ["포트폴리오 첫 화면 공식", "경력 소개가 촌스러워지는 이유", "텍스트 길이 줄이는 법"],
    blog: "포트폴리오는 예쁘게보다 신뢰 가게",
    cta: "무료자료 다운로드 + 템플릿 대기리스트",
  },
  {
    week: 10,
    month: 3,
    focus: "AI 활용으로 속도 차별화",
    goal: "AI 실무 치트키 카테고리 강화",
    tasks: [
      "이메일 자동 메일 3통 시작: 사용법 / 실수 방지 / 유료 템플릿 소개",
    ],
    longform: "챗GPT + 캔바로 상세페이지 문구부터 시안까지 1시간 컷",
    shorts: ["챗GPT에 넣을 질문 1개", "문구를 바로 쓰면 안 되는 이유", "AI 결과물을 고르는 기준"],
    blog: "AI는 대신 만드는 도구가 아니라 초안 가속기",
  },
  {
    week: 11,
    month: 3,
    focus: "전후 비교 콘텐츠로 신뢰 강화",
    goal: "고치는 브랜드라는 인식 강화",
    tasks: ["커뮤니티: 리디자인 받고 싶은 자료 모집", "CTA: 다음 주 라이브 피드백 예고"],
    longform: "구린 결과물 3개, 이렇게 고치면 바로 달라집니다",
    shorts: ["Before/After 1", "Before/After 2", "Before/After 3"],
    blog: "좋아 보이는 결과물의 공통 구조",
  },
  {
    week: 12,
    month: 3,
    focus: "첫 분기 정리 + 번들 출시",
    goal: "비주얼 실무 브랜드로 마감하고 번들 판매",
    tasks: [
      "라이브 1회: 무료자료/유료템플릿 정리, 질문 답변, 짧은 피드백",
      "두 번째 상품 출시: 은디코 비주얼 치트키 스타터팩",
    ],
    longform: "은디코 비주얼 치트키 30일 핵심만 모았습니다",
    shorts: ["90일 요약 1", "가장 반응 좋았던 팁 1", "가장 많이 물어본 질문 1"],
    blog: "직장인 비주얼 실무, 어디서부터 바꾸면 좋은가",
  },
];

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {};
    }
    return JSON.parse(raw);
  } catch {
    return {};
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function setSaveStatus(message) {
  const node = document.getElementById("hero-save-status");
  if (node) {
    node.textContent = message;
  }
}

function markUnsaved(message = "저장되지 않은 변경사항이 있습니다.") {
  state.isDirty = true;
  setSaveStatus(message);
}

function getDefaultStartDate() {
  const today = new Date();
  const iso = today.toISOString().slice(0, 10);
  return iso;
}

function parseLocalDate(value) {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function formatDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function formatDate(date) {
  return new Intl.DateTimeFormat("ko-KR", {
    month: "long",
    day: "numeric",
    weekday: "short",
  }).format(date);
}

function formatDateShort(date) {
  return new Intl.DateTimeFormat("ko-KR", {
    month: "numeric",
    day: "numeric",
  }).format(date);
}

function addDays(date, amount) {
  const next = new Date(date);
  next.setDate(next.getDate() + amount);
  return next;
}

function daysBetween(a, b) {
  const start = new Date(a.getFullYear(), a.getMonth(), a.getDate());
  const end = new Date(b.getFullYear(), b.getMonth(), b.getDate());
  return Math.floor((end - start) / 86400000);
}

function getWeekPlanByDate(date) {
  const diff = daysBetween(parseLocalDate(state.startDate), date);
  if (diff < 0 || diff >= DAY_COUNT) {
    return null;
  }
  const weekIndex = Math.floor(diff / 7);
  return weeklyPlans[weekIndex] || null;
}

function statusLabel(value) {
  return {
    todo: "시작 전",
    doing: "진행 중",
    done: "완료",
    hold: "보류",
  }[value];
}

function createTaskId(scope, dateKey, title) {
  return `${scope}::${dateKey}::${title}`;
}

function getTaskStatus(id) {
  return state.taskStatus?.[id] || "todo";
}

function setTaskStatus(id, value) {
  state.taskStatus = state.taskStatus || {};
  state.taskStatus[id] = value;
  markUnsaved("대시보드 변경사항이 있습니다. 저장 버튼을 눌러 반영하세요.");
  render();
}

function getSelectedDate() {
  return state.selectedDate ? parseLocalDate(state.selectedDate) : parseLocalDate(state.startDate);
}

function setSelectedDate(value) {
  state.selectedDate = value;
  render();
}

function getNoteForDate(dateKey) {
  return state.notes?.[dateKey] || "";
}

function setNoteForDate(dateKey, value) {
  state.notes = state.notes || {};
  if (value) {
    state.notes[dateKey] = value;
  } else {
    delete state.notes[dateKey];
  }
  markUnsaved("메모가 변경되었습니다. 저장 버튼을 눌러 반영하세요.");
}

function getGeneratedDays() {
  const start = parseLocalDate(state.startDate);
  return Array.from({ length: DAY_COUNT }, (_, index) => {
    const date = addDays(start, index);
    const weekPlan = weeklyPlans[Math.floor(index / 7)] || weeklyPlans[weeklyPlans.length - 1];
    const weekdayTasks = dailyRoutine[date.getDay()] || [];
    const weeklyAnchorTasks = [];

    if (date.getDay() === 1) {
      weeklyAnchorTasks.push(`이번 주 핵심 목표: ${weekPlan.focus}`);
      weeklyAnchorTasks.push(`롱폼 주제 확정: ${weekPlan.longform}`);
    }
    if (date.getDay() === 4) {
      weeklyAnchorTasks.push(`블로그 업로드: ${weekPlan.blog}`);
      if (weekPlan.cta) {
        weeklyAnchorTasks.push(`이번 주 CTA 반영: ${weekPlan.cta}`);
      }
    }
    if (date.getDay() === 5) {
      weeklyAnchorTasks.push(`쇼츠/릴스 포맷 반영: ${weekPlan.shorts[0]}`);
    }
    if (date.getDay() === 6) {
      if (weekPlan.tasks?.length) {
        weeklyAnchorTasks.push(weekPlan.tasks[0]);
      }
    }
    if (date.getDay() === 0) {
      weeklyAnchorTasks.push(`주간 숫자 점검: ${weekPlan.goal}`);
    }

    return {
      index,
      date,
      week: weekPlan.week,
      weekdayTasks,
      weeklyAnchorTasks,
      plan: weekPlan,
    };
  });
}

function getDayEntryByDate(date) {
  return getGeneratedDays().find((item) => item.date.toDateString() === date.toDateString()) || null;
}

function getDayTasks(dayEntry) {
  if (!dayEntry) {
    return [];
  }
  const dateKey = formatDateKey(dayEntry.date);
  return [...dayEntry.weekdayTasks, ...dayEntry.weeklyAnchorTasks].map((title) => ({
    id: createTaskId("day", dateKey, title),
    title,
  }));
}

function getDayCompletion(dayEntry) {
  const tasks = getDayTasks(dayEntry);
  if (!tasks.length) {
    return { done: 0, total: 0, percent: 0 };
  }
  const done = tasks.filter((task) => getTaskStatus(task.id) === "done").length;
  return {
    done,
    total: tasks.length,
    percent: Math.round((done / tasks.length) * 100),
  };
}

function makeTaskElement(task) {
  const template = document.getElementById("task-item-template");
  const node = template.content.firstElementChild.cloneNode(true);
  node.querySelector(".task-title").textContent = task.title;
  node.querySelector(".task-meta").textContent = task.meta;
  const select = node.querySelector("select");
  select.value = getTaskStatus(task.id);
  select.dataset.status = select.value;
  select.addEventListener("change", (event) => {
    setTaskStatus(task.id, event.target.value);
  });
  return node;
}

function getAllTrackableTasks() {
  const days = getGeneratedDays();
  const dailyTasks = days.flatMap((day) => {
    const dateKey = day.date.toISOString().slice(0, 10);
    return [...day.weekdayTasks, ...day.weeklyAnchorTasks].map((title) => ({
      id: createTaskId("day", dateKey, title),
      title,
    }));
  });
  const weeklyTasks = weeklyPlans.flatMap((plan) => {
    const list = [
      ...plan.tasks,
      `롱폼: ${plan.longform}`,
      `블로그: ${plan.blog}`,
      ...plan.shorts.map((item) => `쇼츠: ${item}`),
    ];
    if (plan.leadMagnet) {
      list.push(`무료자료: ${plan.leadMagnet}`);
    }
    if (plan.community) {
      list.push(`커뮤니티: ${plan.community}`);
    }
    if (plan.cta) {
      list.push(`CTA: ${plan.cta}`);
    }
    return list.map((title) => ({
      id: createTaskId("week", `week-${plan.week}`, title),
      title,
    }));
  });
  return [...dailyTasks, ...weeklyTasks];
}

function getStatusCounts() {
  const tasks = getAllTrackableTasks();
  const counts = { todo: 0, doing: 0, done: 0, hold: 0 };
  tasks.forEach((task) => {
    counts[getTaskStatus(task.id)] += 1;
  });
  return { counts, total: tasks.length };
}

function getWeeklyCompletionStats() {
  return weeklyPlans.map((plan) => {
    const list = [
      ...plan.tasks,
      `롱폼: ${plan.longform}`,
      `블로그: ${plan.blog}`,
      ...plan.shorts.map((item) => `쇼츠: ${item}`),
    ];
    if (plan.leadMagnet) {
      list.push(`무료자료: ${plan.leadMagnet}`);
    }
    if (plan.community) {
      list.push(`커뮤니티: ${plan.community}`);
    }
    if (plan.cta) {
      list.push(`CTA: ${plan.cta}`);
    }

    const taskIds = list.map((title) => createTaskId("week", `week-${plan.week}`, title));
    const done = taskIds.filter((id) => getTaskStatus(id) === "done").length;
    const total = taskIds.length;
    return {
      week: plan.week,
      done,
      total,
      percent: total ? Math.round((done / total) * 100) : 0,
    };
  });
}

function renderStats() {
  const container = document.getElementById("stats-grid");
  container.innerHTML = "";

  const { counts, total } = getStatusCounts();
  const doneCount = counts.done;
  const doingCount = counts.doing;
  const percent = Math.round((doneCount / total) * 100) || 0;
  const currentWeek = getWeekPlanByDate(new Date());
  const statItems = [
    { value: `${percent}%`, label: "전체 완료율" },
    { value: `${doneCount}/${total}`, label: "완료한 체크 항목" },
    { value: `${doingCount}`, label: "현재 진행 중" },
    { value: currentWeek ? `${currentWeek.week}주차` : "준비중", label: "오늘 기준 주차" },
  ];

  statItems.forEach((item) => {
    const card = document.createElement("article");
    card.className = "card stat-card";
    card.innerHTML = `<p class="value">${item.value}</p><p>${item.label}</p>`;
    container.appendChild(card);
  });
}

function polarToCartesian(cx, cy, r, angleDeg) {
  const angleRad = (angleDeg * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(angleRad),
    y: cy + r * Math.sin(angleRad),
  };
}

function describeArc(cx, cy, r, startAngle, endAngle) {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1";
  return `M ${start.x} ${start.y} A ${r} ${r} 0 ${largeArcFlag} 0 ${end.x} ${end.y}`;
}

function renderProgressCharts() {
  const donut = document.getElementById("progress-donut");
  const weekly = document.getElementById("weekly-chart");
  donut.innerHTML = "";
  weekly.innerHTML = "";

  const { counts, total } = getStatusCounts();
  const colorMap = {
    done: "#266c63",
    doing: "#bf5f2f",
    hold: "#6d5f8f",
    todo: "#dcc8ad",
  };
  const labelMap = {
    done: "완료",
    doing: "진행 중",
    hold: "보류",
    todo: "시작 전",
  };
  const order = ["done", "doing", "hold", "todo"];
  const radius = 84;
  const circumferenceData = [];
  let currentAngle = 0;

  order.forEach((key) => {
    const value = counts[key];
    const angle = total ? (value / total) * 360 : 0;
    if (value > 0) {
      circumferenceData.push({
        key,
        value,
        path: describeArc(110, 110, radius, currentAngle, currentAngle + angle),
        color: colorMap[key],
      });
    }
    currentAngle += angle;
  });

  const donePercent = total ? Math.round((counts.done / total) * 100) : 0;
  const donutWrap = document.createElement("div");
  donutWrap.className = "donut-wrap";
  donutWrap.innerHTML = `
    <svg viewBox="0 0 220 220" aria-hidden="true">
      <circle cx="110" cy="110" r="${radius}" fill="none" stroke="rgba(37, 29, 20, 0.08)" stroke-width="24"></circle>
      ${circumferenceData
        .map(
          (item) =>
            `<path d="${item.path}" fill="none" stroke="${item.color}" stroke-width="24" stroke-linecap="round"></path>`,
        )
        .join("")}
    </svg>
    <div class="donut-center">
      <div>
        <strong>${donePercent}%</strong>
        <span>완료 비율</span>
      </div>
    </div>
  `;

  const legend = document.createElement("div");
  legend.className = "chart-legend";
  order.forEach((key) => {
    const row = document.createElement("div");
    row.className = "legend-row";
    const share = total ? Math.round((counts[key] / total) * 100) : 0;
    row.innerHTML = `
      <span class="legend-swatch" style="background:${colorMap[key]};"></span>
      <span class="legend-name">${labelMap[key]}</span>
      <span class="legend-value">${counts[key]}개 · ${share}%</span>
    `;
    legend.appendChild(row);
  });

  donut.appendChild(donutWrap);
  donut.appendChild(legend);

  getWeeklyCompletionStats().forEach((item) => {
    const node = document.createElement("div");
    node.className = "bar-item";
    node.innerHTML = `
      <div class="bar-rail">
        <div class="bar-fill" style="height:${item.percent}%;"></div>
        <div class="bar-top-label">${item.percent}%</div>
      </div>
      <div class="bar-bottom">
        <p class="bar-week">${item.week}주차</p>
        <p class="bar-meta">${item.done}/${item.total}</p>
      </div>
    `;
    weekly.appendChild(node);
  });
}

function renderToday() {
  const container = document.getElementById("today-tasks");
  const caption = document.getElementById("today-caption");
  container.innerHTML = "";

  const activeDate = getSelectedDate();
  const dayData = getDayEntryByDate(activeDate);
  const isToday = activeDate.toDateString() === new Date().toDateString();

  caption.textContent = isToday
    ? `${formatDate(activeDate)} 기준`
    : `${formatDate(activeDate)} 선택됨`;

  const tasks = [...(dayData?.weekdayTasks || []), ...(dayData?.weeklyAnchorTasks || [])];

  if (!tasks.length) {
    container.innerHTML = `<p class="muted">표시할 오늘 할 일이 없습니다.</p>`;
    return;
  }

  tasks.forEach((title) => {
    const dateKey = formatDateKey(activeDate);
    container.appendChild(
      makeTaskElement({
        id: createTaskId("day", dateKey, title),
        title,
        meta: `Day ${dayData.index + 1} · ${dayData.week}주차`,
      }),
    );
  });
}

function renderCurrentWeek() {
  const container = document.getElementById("current-week");
  const caption = document.getElementById("current-week-caption");
  container.innerHTML = "";

  const activeDate = getSelectedDate();
  const plan = getWeekPlanByDate(activeDate) || weeklyPlans[0];
  caption.textContent = `${plan.month}개월차 · ${plan.week}주차`;

  const blocks = [
    {
      title: "핵심 목표",
      text: `${plan.focus} / ${plan.goal}`,
    },
    {
      title: "롱폼",
      text: plan.longform,
    },
    {
      title: "쇼츠 3개",
      text: plan.shorts.join(" / "),
    },
    {
      title: "블로그",
      text: plan.blog,
    },
  ];

  if (plan.leadMagnet) {
    blocks.push({ title: "무료자료", text: plan.leadMagnet });
  }
  if (plan.community) {
    blocks.push({ title: "커뮤니티", text: plan.community });
  }
  if (plan.cta) {
    blocks.push({ title: "CTA", text: plan.cta });
  }
  if (plan.tasks?.length) {
    blocks.push({ title: "추가 실행", text: plan.tasks.join(" / ") });
  }

  blocks.forEach((block) => {
    const item = document.createElement("section");
    item.className = "focus-block";
    item.innerHTML = `<h3>${block.title}</h3><p>${block.text}</p>`;
    container.appendChild(item);
  });
}

function renderNotes() {
  const activeDate = getSelectedDate();
  const dateKey = activeDate.toISOString().slice(0, 10);
  const caption = document.getElementById("note-caption");
  const textarea = document.getElementById("note-input");
  const status = document.getElementById("note-status");
  const noteValue = getNoteForDate(dateKey);

  caption.textContent = `${formatDate(activeDate)} 메모`;
  textarea.value = noteValue;
  status.textContent = noteValue
    ? "이 날짜 메모가 입력되어 있습니다."
    : "메모를 입력한 뒤 저장 버튼을 누르세요.";
}

function renderCalendar() {
  const container = document.getElementById("calendar-grid");
  const caption = document.getElementById("calendar-caption");
  container.innerHTML = "";

  const days = getGeneratedDays();
  const start = parseLocalDate(state.startDate);
  const end = addDays(start, DAY_COUNT - 1);
  const selectedDate = getSelectedDate();
  const today = new Date();
  caption.textContent = `${formatDateShort(start)} 시작 · ${formatDateShort(end)} 종료`;

  const monthMap = new Map();
  days.forEach((day) => {
    const key = `${day.date.getFullYear()}-${day.date.getMonth()}`;
    if (!monthMap.has(key)) {
      monthMap.set(key, []);
    }
    monthMap.get(key).push(day);
  });

  monthMap.forEach((monthDays) => {
    const monthCard = document.createElement("section");
    monthCard.className = "calendar-month";
    const first = monthDays[0].date;
    const monthLabel = new Intl.DateTimeFormat("ko-KR", {
      year: "numeric",
      month: "long",
    }).format(first);
    const monthStartWeekday = first.getDay();

    monthCard.innerHTML = `
      <div class="calendar-month-head">
        <h3>${monthLabel}</h3>
        <p>${monthDays.length}일 포함</p>
      </div>
      <div class="calendar-weekdays">
        <span>일</span>
        <span>월</span>
        <span>화</span>
        <span>수</span>
        <span>목</span>
        <span>금</span>
        <span>토</span>
      </div>
      <div class="calendar-days"></div>
    `;

    const daysGrid = monthCard.querySelector(".calendar-days");
    Array.from({ length: monthStartWeekday }).forEach(() => {
      const spacer = document.createElement("div");
      spacer.className = "calendar-spacer";
      daysGrid.appendChild(spacer);
    });

    monthDays.forEach((day) => {
      const completion = getDayCompletion(day);
      const button = document.createElement("button");
      button.type = "button";
      const isSelected = day.date.toDateString() === selectedDate.toDateString();
      const isToday = day.date.toDateString() === today.toDateString();
      const isHighComplete = completion.percent >= 70 && completion.total > 0;
      button.className = `calendar-day${isSelected ? " is-selected" : ""}${isToday ? " is-today" : ""}${isHighComplete ? " is-high-complete" : ""}`;
      button.innerHTML = `
        <div class="calendar-day-top">
          <span class="calendar-day-number">${day.date.getDate()}</span>
          <span class="calendar-day-index">D${day.index + 1}</span>
        </div>
        <p class="calendar-day-week">${day.week}주차</p>
        <div class="calendar-progress">
          <div class="calendar-progress-bar"><span style="width: ${completion.percent}%;"></span></div>
          <span class="calendar-progress-label">${completion.done}/${completion.total}</span>
        </div>
      `;
      button.addEventListener("click", () => {
        setSelectedDate(formatDateKey(day.date));
      });
      daysGrid.appendChild(button);
    });

    container.appendChild(monthCard);
  });
}

function renderWeeklyRoadmap() {
  const container = document.getElementById("weekly-roadmap");
  container.innerHTML = "";
  const currentWeek = getWeekPlanByDate(new Date())?.week;

  weeklyPlans.forEach((plan) => {
    const card = document.createElement("article");
    card.className = `week-card${currentWeek === plan.week ? " current" : ""}`;
    const taskLines = [
      ...plan.tasks,
      `롱폼: ${plan.longform}`,
      `블로그: ${plan.blog}`,
      ...plan.shorts.map((item) => `쇼츠: ${item}`),
    ];
    if (plan.leadMagnet) {
      taskLines.push(`무료자료: ${plan.leadMagnet}`);
    }
    if (plan.community) {
      taskLines.push(`커뮤니티: ${plan.community}`);
    }
    if (plan.cta) {
      taskLines.push(`CTA: ${plan.cta}`);
    }

    card.innerHTML = `
      <span class="week-chip">${plan.month}개월차 · ${plan.week}주차</span>
      <h3>${plan.focus}</h3>
      <p class="week-copy">${plan.goal}</p>
      <div class="week-task-list"></div>
    `;
    const list = card.querySelector(".week-task-list");
    taskLines.forEach((title) => {
      const id = createTaskId("week", `week-${plan.week}`, title);
      list.appendChild(
        makeTaskElement({
          id,
          title,
          meta: `${plan.week}주차 · ${statusLabel(getTaskStatus(id))}`,
        }),
      );
    });
    container.appendChild(card);
  });
}

function renderPills(targetId, values) {
  const container = document.getElementById(targetId);
  container.innerHTML = "";
  values.forEach((value) => {
    const pill = document.createElement("span");
    pill.className = "pill";
    pill.textContent = value;
    container.appendChild(pill);
  });
}

function renderDetailBoxes(targetId, items) {
  const container = document.getElementById(targetId);
  container.innerHTML = "";
  items.forEach((item) => {
    const box = document.createElement("section");
    box.className = "detail-box";
    const list = item.items
      ? `<ul>${item.items.map((line) => `<li>${line}</li>`).join("")}</ul>`
      : `<p class="detail-copy">${item.description}</p>`;
    box.innerHTML = `<h3>${item.title}</h3>${list}`;
    container.appendChild(box);
  });
}

function renderDateRange() {
  const start = parseLocalDate(state.startDate);
  const end = addDays(start, DAY_COUNT - 1);
  document.getElementById("date-range").textContent = `${formatDateShort(start)} - ${formatDateShort(end)} · 총 ${DAY_COUNT}일`;
}

function render() {
  renderDateRange();
  renderStats();
  renderCalendar();
  renderToday();
  renderCurrentWeek();
  renderNotes();
  renderProgressCharts();
  renderWeeklyRoadmap();
  renderPills("problems", positionProblems);
  renderDetailBoxes("playlists", playlists);
  renderPills("framework-list", frameworkSteps);
  renderPills("site-map", siteMap);
  renderDetailBoxes("products", products);
  renderDetailBoxes("metrics", metrics);
}

const state = {
  startDate: loadState().startDate || getDefaultStartDate(),
  selectedDate: loadState().selectedDate || loadState().startDate || getDefaultStartDate(),
  notes: loadState().notes || {},
  taskStatus: loadState().taskStatus || {},
  isDirty: false,
};

document.getElementById("start-date").value = state.startDate;
document.getElementById("start-date").addEventListener("change", (event) => {
  state.startDate = event.target.value;
  state.selectedDate = event.target.value;
  markUnsaved("시작일이 변경되었습니다. 저장 버튼을 눌러 반영하세요.");
  render();
});

document.getElementById("save-dashboard").addEventListener("click", () => {
  state.startDate = document.getElementById("start-date").value;
  state.selectedDate = state.startDate;
  saveState();
  state.isDirty = false;
  setSaveStatus("전체 대시보드 변경사항이 저장되었습니다.");
  render();
});

document.getElementById("reset-progress").addEventListener("click", () => {
  state.taskStatus = {};
  markUnsaved("진행 상태가 초기화되었습니다. 저장 버튼을 눌러 반영하세요.");
  render();
});

document.getElementById("note-input").addEventListener("input", (event) => {
  const dateKey = formatDateKey(getSelectedDate());
  setNoteForDate(dateKey, event.target.value);
  document.getElementById("note-status").textContent = event.target.value.trim()
    ? "입력됨 · 저장 대기 중"
    : "메모를 입력한 뒤 저장 버튼을 누르세요.";
});

render();
