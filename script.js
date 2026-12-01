// Architectural Portfolio Data & Logic
const projectsData = [
    {
        id: 1,
        title: "정자에서 피어난 꽃, 도시의 숨결을 만개하다.",
        category: "cultural",
        year: "정자동 복합문화센터",
        location: "인근 대단지 아파트와 학교들의 중심 (학군지 · 정자동)",
        area: "학교 연계 교육·체험기관 + 정자동 유래 기반 전통문화센터",
        structure: "계승(매스의 유기적 연결) · 만개(상층 사선 확장 매스) · 빛이 머무는 중정",
        concept: "본 프로젝트는 지역의 역사적 뿌리인 '정자'의 정체성을 현대적으로 계승하여, 사선으로 뻗어나가는 역동적인 외관과 빛이 머무는 아름다운 중정을 갖춘 복합문화센터 프로젝트입니다. 인근 대단지 아파트와 학교들의 중심에 위치해 세대와 교육을 아우르는 강력한 커뮤니티 시너지를 창출하며, 지역민 모두가 일상 속에서 문화를 향유하고 교감하는 새로운 시그니처 랜드마크를 완성합니다.",
        keywords: [
            { label: "계승", detail: "끊이지 않고 이어지다 → 매스의 유기적 연결" },
            { label: "만개", detail: "꽃이 피어나듯 사방으로 뻗어나가다 → 상층으로 올라갈수록 사선으로 넓어지는 매스" }
        ],
        diagramSteps: [
            { source: "학군지", target: "학교와 연계된 교육·체험기관" },
            { source: "정자동의 유래", target: "전통문화센터" }
        ],
        images: [
            "models/Enscape_2026-10-08-16-27-42.png",
            "models/Enscape_2026-10-08-16-34-33.png",
            "models/Enscape_2026-10-08-16-37-41.png",
            "models/Enscape_2026-10-08-16-39-19.png"
        ]
    }
];

// --- 1. Project Modal Logic ---
function buildConceptDiagramSvg() {
    return `
        <svg viewBox="0 0 760 280" xmlns="http://www.w3.org/2000/svg" style="width: 100%; border-radius: 8px; border: 1px solid var(--border); background: #100d18;">
            <defs>
                <linearGradient id="modalBoxGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#d8b4fe" stop-opacity="0.22"/>
                    <stop offset="100%" stop-color="#7e22ce" stop-opacity="0.14"/>
                </linearGradient>
            </defs>
            <text x="380" y="34" text-anchor="middle" fill="#e9d5ff" font-family="Space Grotesk, Noto Sans KR, sans-serif" font-size="14" font-weight="700" letter-spacing="1.2">CONCEPT DERIVATION DIAGRAM (컨셉 도출 과정)</text>
            
            <!-- Left Branch 1 -->
            <rect x="40" y="64" width="160" height="58" rx="8" fill="url(#modalBoxGrad)" stroke="#c4b5fd" stroke-width="1.5"/>
            <text x="120" y="98" text-anchor="middle" fill="#f5f3ff" font-family="Noto Sans KR, sans-serif" font-size="14" font-weight="700">학군지</text>
            
            <line x1="200" y1="93" x2="255" y2="93" stroke="#d8b4fe" stroke-width="2" stroke-dasharray="4 3"/>
            <polygon points="255,88 265,93 255,98" fill="#d8b4fe"/>
            
            <rect x="268" y="64" width="230" height="58" rx="8" fill="rgba(216,180,254,0.1)" stroke="#d8b4fe" stroke-width="1.5"/>
            <text x="383" y="98" text-anchor="middle" fill="#e9d5ff" font-family="Noto Sans KR, sans-serif" font-size="13" font-weight="600">학교 연계 교육 · 체험기관</text>

            <!-- Left Branch 2 -->
            <rect x="40" y="162" width="160" height="58" rx="8" fill="url(#modalBoxGrad)" stroke="#c4b5fd" stroke-width="1.5"/>
            <text x="120" y="196" text-anchor="middle" fill="#f5f3ff" font-family="Noto Sans KR, sans-serif" font-size="14" font-weight="700">정자동의 유래</text>
            
            <line x1="200" y1="191" x2="255" y2="191" stroke="#d8b4fe" stroke-width="2" stroke-dasharray="4 3"/>
            <polygon points="255,186 265,191 255,196" fill="#d8b4fe"/>
            
            <rect x="268" y="162" width="230" height="58" rx="8" fill="rgba(216,180,254,0.1)" stroke="#d8b4fe" stroke-width="1.5"/>
            <text x="383" y="196" text-anchor="middle" fill="#e9d5ff" font-family="Noto Sans KR, sans-serif" font-size="13" font-weight="600">전통문화센터</text>

            <!-- Merge to Final Result -->
            <path d="M 498 93 L 535 93 L 535 191 L 498 191" fill="none" stroke="#f0abfc" stroke-width="2"/>
            <line x1="535" y1="142" x2="565" y2="142" stroke="#f0abfc" stroke-width="2"/>
            <polygon points="565,137 575,142 565,147" fill="#f0abfc"/>

            <rect x="578" y="88" width="146" height="108" rx="12" fill="rgba(240,171,252,0.16)" stroke="#f0abfc" stroke-width="2"/>
            <text x="651" y="128" text-anchor="middle" fill="#f5f3ff" font-family="Noto Sans KR, sans-serif" font-size="14" font-weight="700">복합문화센터</text>
            <text x="651" y="152" text-anchor="middle" fill="#e9d5ff" font-family="Noto Sans KR, sans-serif" font-size="11">세대 · 교육 시너지</text>
            <text x="651" y="172" text-anchor="middle" fill="#f0abfc" font-family="Noto Sans KR, sans-serif" font-size="11">계승 · 만개 · 중정</text>
        </svg>
    `;
}

function openProjectModal(id) {
    const project = projectsData.find(p => p.id === id);
    if (!project) return;

    const imagesSection = project.images.length > 0
        ? `<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 1rem;">
               ${project.images.map(img => `<img src="${img}" style="width: 100%; border-radius: 8px; border: 1px solid var(--border); object-fit: cover;" loading="lazy">`).join('')}
           </div>
           <div style="margin-top: 1rem;">${buildConceptDiagramSvg()}</div>`
        : `${buildConceptDiagramSvg()}`;

    const modalBody = document.getElementById('modal-content-body');
    modalBody.innerHTML = `
        <div style="margin-bottom: 1.5rem;">
            <span style="color: var(--accent); font-size: 0.85rem; font-weight: 600;">${project.category.toUpperCase()} | ${project.year}</span>
            <h2 style="font-family: var(--font-heading); font-size: 1.9rem; margin: 0.4rem 0 1rem 0;">${project.title}</h2>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1.5rem; background: rgba(15, 12, 24, 0.48); padding: 1.2rem; border-radius: var(--radius-sm); border: 1px solid var(--border);">
            <div><strong>입지 맥락:</strong> <span style="color: var(--text-secondary);">${project.location}</span></div>
            <div><strong>프로그램 구성:</strong> <span style="color: var(--text-secondary);">${project.area}</span></div>
            <div style="grid-column: span 2;"><strong>매스 디자인 요소:</strong> <span style="color: var(--text-secondary);">${project.structure}</span></div>
        </div>

        <div style="margin-bottom: 1.8rem;">
            <h4 style="margin-bottom: 0.5rem; color: var(--accent);">설계 개념 (Design Concept)</h4>
            <p style="color: var(--text-secondary); line-height: 1.8;">${project.concept}</p>
        </div>

        <div style="margin-bottom: 1.8rem;">
            <h4 style="margin-bottom: 0.6rem; color: var(--accent);">핵심 콘셉트 키워드 &amp; 매스 적용</h4>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.8rem;">
                ${project.keywords.map(k => `
                    <div style="background: rgba(216, 180, 254, 0.06); border: 1px solid var(--border); padding: 0.9rem 1rem; border-radius: var(--radius-sm);">
                        <strong style="color: var(--accent); display: block; margin-bottom: 0.25rem;">#${k.label}</strong>
                        <span style="font-size: 0.85rem; color: var(--text-secondary);">${k.detail}</span>
                    </div>
                `).join('')}
            </div>
        </div>

        <div style="display: flex; flex-direction: column; gap: 0.8rem;">
            <h4 style="margin-bottom: 0.2rem; color: var(--accent);">주요 렌더링 및 컨셉 도출 다이어그램</h4>
            ${imagesSection}
        </div>
        
        <div style="margin-top: 2rem; text-align: right;">
            <a href="#design-rationale" class="btn-secondary" onclick="closeProjectModal()" style="display: inline-flex; text-decoration: none;">
                <span class="sparkle">✦</span> 컨셉 &amp; 매스 핵심 브리핑 보기 ↗
            </a>
        </div>
    `;

    document.getElementById('project-modal').classList.add('show');
}

function closeProjectModal(e) {
    if (!e || e.target.id === 'project-modal' || e.target.classList.contains('btn-close') || e.target.tagName === 'A') {
        document.getElementById('project-modal').classList.remove('show');
    }
}

// --- 2. Filter Button Logic ---
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.dataset.filter;
        document.querySelectorAll('.project-card').forEach(card => {
            if (filter === 'all' || card.dataset.category === filter) {
                card.style.display = '';
            } else {
                card.style.display = 'none';
            }
        });
    });
});

// --- 3. Mass & Spatial Image Showcase ---
const partAnnotations = {
    overall: {
        title: "전체 매스 (계승 & 만개)",
        desc: "유기적으로 이어지는 하부 기단 위에 상층으로 올라갈수록 사선으로 넓어지는 매스와 중심 중정을 결합한 복합문화센터 전체 조감입니다.",
        src: "models/Enscape_2026-10-08-16-27-42.png"
    },
    podium: {
        title: "계승 기단부 (유기적 연결)",
        desc: "키워드 '계승(끊이지 않고 이어지다)'을 반영한 저층 필로티 및 진입부로, 주변 보행과 조경이 중정 내부로 자연스럽게 이어집니다.",
        src: "models/Enscape_2026-10-08-16-34-33.png"
    },
    tower: {
        title: "만개 매스 (상층 사선 확장 & 브릿지)",
        desc: "키워드 '만개(꽃이 피어나듯 사방으로 뻗어나가다)'를 형상화한 상층 사선 매스와 각 공간을 입체적으로 연결하는 곡선 브릿지입니다.",
        src: "models/Enscape_2026-10-08-16-39-19.png"
    },
    atrium: {
        title: "빛이 머무는 중정 (Light Courtyard)",
        desc: "사선으로 벌어진 매스 사이 중심부에 위치해 자연광이 머무르며, 소나무 조경과 수공간·외부 계단을 통해 지역민이 교감하는 중정입니다.",
        src: "models/Enscape_2026-10-08-16-37-41.png"
    },
    roof: {
        title: "정자 캐노피 (Pavilion Roof)",
        desc: "지역의 역사적 뿌리인 '정자(亭子)'의 처마 선과 정체성을 현대적으로 계승해 상부 테라스와 전체 매스를 아우르는 지붕 조형입니다.",
        src: "models/Enscape_2026-10-08-16-27-42.png"
    }
};

function selectMassElement(partName, btnEl) {
    document.querySelectorAll('.part-btn').forEach(btn => btn.classList.remove('active'));
    if (btnEl) btnEl.classList.add('active');

    const info = partAnnotations[partName] || partAnnotations.overall;
    document.getElementById('anno-title').innerText = info.title;
    document.getElementById('anno-desc').innerText = info.desc;

    const imgEl = document.getElementById('mass-showcase-img');
    const fallbackEl = document.getElementById('mass-image-fallback');
    if (imgEl && fallbackEl) {
        if (info.src) {
            imgEl.src = info.src;
            imgEl.style.display = 'block';
            fallbackEl.style.display = 'none';
        } else {
            imgEl.removeAttribute('src');
            imgEl.style.display = 'none';
            fallbackEl.style.display = 'block';
        }
    }
}

// --- 4. Audience-Tailored Concept Briefing Logic ---
const briefingData = {
    concept: {
        tag: "CORE CONCEPT",
        title: "정자에서 피어난 꽃, 도시의 숨결을 만개하다.",
        bullets: [
            "지역의 역사적 뿌리인 '정자'의 정체성을 현대적으로 계승해 지역성과 상징성을 동시에 담았습니다.",
            "사선으로 뻗어나가는 역동적인 외관과 빛이 머무는 아름다운 중정을 결합한 복합문화센터를 제안합니다.",
            "지역민 모두가 일상 속에서 문화를 향유하고 교감하는 새로운 시그니처 랜드마크를 완성합니다."
        ]
    },
    urban: {
        tag: "SITE & COMMUNITY SYNERGY",
        title: "인근 대단지 아파트와 학교 중심에서 피어나는 세대·교육 커뮤니티",
        bullets: [
            "인근 대단지 아파트와 학교들의 중심에 위치해 학생부터 어르신까지 자연스럽게 모이는 입지적 거점을 형성합니다.",
            "학군지 맥락을 반영한 학교 연계 교육·체험기관으로 지역 교육 인프라를 확장합니다.",
            "세대와 교육을 아우르는 프로그램 구성을 통해 지속적인 커뮤니티 시너지를 창출합니다."
        ]
    },
    structure: {
        tag: "MASS DESIGN ELEMENTS",
        title: "핵심 키워드 '계승'과 '만개'의 건축적 매스 구현",
        bullets: [
            "계승 (끊이지 않고 이어지다) → 주변 도시 맥락과 내부 동선을 하나로 묶는 매스의 유기적 연결을 구현했습니다.",
            "만개 (꽃이 피어나듯 사방으로 뻗어나가다) → 상층으로 올라갈수록 사선으로 넓어지는 역동적인 매스를 계획했습니다.",
            "벌어진 매스 중심부에 빛이 머무는 중정을 배치해 개방감과 쾌적한 체류 환경을 제공합니다."
        ]
    },
    computational: {
        tag: "CONCEPT DERIVATION DIAGRAM",
        title: "지역 맥락 분석을 통한 복합문화센터 프로그램 도출 과정",
        bullets: [
            "학군지 분석 → 지역 학교와 긴밀하게 연계되는 교육·체험기관 프로그램을 도출했습니다.",
            "정자동의 유래 → 지역의 역사적 뿌리인 정자 정체성을 계승하는 전통문화센터를 배치했습니다.",
            "두 프로그램의 결합을 통해 교육·체험과 전통문화가 공존하는 지역 맞춤형 복합문화센터로 완성했습니다."
        ]
    }
};

function switchBriefing(type) {
    document.querySelectorAll('.r-tab').forEach(btn => btn.classList.remove('active'));
    event?.currentTarget?.classList.add('active');

    const data = briefingData[type];
    if (!data) return;

    const display = document.getElementById('briefing-display');
    display.innerHTML = `
        <div class="briefing-box">
            <span class="briefing-tag">${data.tag}</span>
            <h4 class="briefing-heading">${data.title}</h4>
            <ul class="briefing-list">
                ${data.bullets.map(b => `<li><span class="bullet-dot">▸</span> <span>${b}</span></li>`).join('')}
            </ul>
        </div>
    `;
}

// ==========================================================================
// 🤖 5. Floating AI Docent Chatbot Logic (하이브리드: 룰베이스 B + Gemini A)
// ==========================================================================

let userGeminiApiKey = localStorage.getItem('archi_gemini_key') || '';

// 5-1. 시나리오 룰베이스 답변 데이터베이스 (옵션 B: 키 없이 100% 동작)
const scenarioResponses = [
    {
        keywords: ["컨셉", "정자", "꽃", "만개", "계승", "복합문화센터"],
        answer: "본 프로젝트는 '정자에서 피어난 꽃, 도시의 숨결을 만개하다'를 컨셉으로 합니다. 지역의 역사적 뿌리인 '정자'의 정체성을 매스의 유기적 연결(계승)로 풀어내고, 꽃이 피어나듯 상층으로 올라갈수록 사선으로 넓어지는 역동적인 매스(만개)와 빛이 머무는 중정을 구현했습니다."
    },
    {
        keywords: ["매스", "사선", "중정", "유기적", "연결", "빛"],
        answer: "매스 디자인에는 두 가지 핵심 요소가 적용되었습니다. 첫째, 끊이지 않고 이어지는 '계승' 키워드를 반영한 매스의 유기적 연결, 둘째, '만개' 키워드처럼 상층으로 갈수록 사선으로 넓어지는 매스입니다. 중심의 빛이 머무는 중정은 지역민이 교감하는 열린 휴식처 역할을 합니다."
    },
    {
        keywords: ["학군지", "교육", "체험", "전통", "정자동", "프로그램", "다이어그램"],
        answer: "컨셉 도출 과정에서 인근 대단지 아파트와 학군지 맥락을 반영해 '학교 연계 교육·체험기관'을, 정자동의 유래에서 '전통문화센터'를 도출했습니다. 두 프로그램이 결합되어 세대와 교육을 아우르는 커뮤니티 시너지를 만들어냅니다."
    },
    {
        keywords: ["연락처", "이메일", "문의", "메일"],
        answer: "김석현 학생의 포트폴리오에 관심을 가져주셔서 감사합니다! 📧 이메일: shzz5501@gmail.com 으로 연락 주시면 프로젝트에 대한 자세한 이야기를 나누실 수 있습니다."
    }
];

// 5-2. 챗봇 열기/닫기 토글
function toggleChatbot() {
    const windowEl = document.getElementById('chatbot-window');
    windowEl.classList.toggle('open');
    if (windowEl.classList.contains('open')) {
        document.getElementById('chatbot-input').focus();
    }
}

// 5-3. 추천 질문 칩 클릭 시 질문 자동 전송
function askChip(questionText) {
    appendChatMessage('user', questionText);
    processChatQuery(questionText);
}

// 5-4. 입력창 Submit 이벤트
function handleChatSubmit(e) {
    e.preventDefault();
    const inputEl = document.getElementById('chatbot-input');
    const text = inputEl.value.trim();
    if (!text) return;

    inputEl.value = '';
    appendChatMessage('user', text);
    processChatQuery(text);
}

// 5-5. 메시지 화면 렌더링
function appendChatMessage(role, text) {
    const messagesWrap = document.getElementById('chatbot-messages');
    const msgDiv = document.createElement('div');
    msgDiv.className = `cb-msg ${role}`;
    
    const bubble = document.createElement('div');
    bubble.className = 'cb-msg-bubble';
    bubble.innerHTML = text.replace(/\n/g, '<br>');

    msgDiv.appendChild(bubble);
    messagesWrap.appendChild(msgDiv);
    messagesWrap.scrollTop = messagesWrap.scrollHeight;
    return bubble;
}

// 5-6. 답변 처리 로직 (옵션 A Gemini API 또는 옵션 B 룰베이스)
async function processChatQuery(userQuery) {
    // 1) 옵션 A: Gemini API 키가 등록되어 있는 경우
    if (userGeminiApiKey) {
        const loadingBubble = appendChatMessage('bot', 'AI 도슨트가 생각 중입니다... 💭');
        try {
            const aiAnswer = await fetchGeminiAnswer(userQuery);
            loadingBubble.innerHTML = aiAnswer.replace(/\n/g, '<br>');
        } catch (err) {
            console.error('Gemini API Error:', err);
            loadingBubble.innerHTML = `⚠️ Gemini API 응답 중 오류가 발생했습니다.<br><small style="color:var(--text-muted);">${err.message}</small><br>상단 ⚙️ 설정에서 API 키를 재확인하거나 룰베이스 모드를 이용해주세요.`;
        }
        return;
    }

    // 2) 옵션 B: 룰베이스 시나리오 매칭 (키 없이 100% 안전)
    const lowerQuery = userQuery.toLowerCase();
    const matched = scenarioResponses.find(item => 
        item.keywords.some(k => lowerQuery.includes(k.toLowerCase()))
    );

    const botResponse = matched 
        ? matched.answer 
        : `좋은 질문 감사합니다! 😊<br><br>현재 <strong>[룰베이스 모드]</strong>로 운영 중입니다. 하단 추천 질문 칩(채광 원리, 캔틸레버 구조, 친환경 재료, 연락처)을 클릭하시면 정확한 해설을 확인하실 수 있습니다.<br><br><small style="color:var(--text-muted);">※ 상단 ⚙️ 아이콘에서 Google Gemini API 키를 등록하시면 자유로운 실시간 AI 대화가 활성화됩니다.</small>`;

    // 타이핑 지연 효과 (실제 응답 느낌 부여)
    const bubble = appendChatMessage('bot', '...');
    setTimeout(() => {
        bubble.innerHTML = botResponse;
        const messagesWrap = document.getElementById('chatbot-messages');
        messagesWrap.scrollTop = messagesWrap.scrollHeight;
    }, 350);
}

// 5-7. Google Gemini REST API 호출기 (자동 모델 탐색 및 스마트 폴백 내장)
// 💡 Auto-Context Injection: 학생이 입력한 projectsData 및 프로필 데이터를 AI에게 자동 주입
function buildArchitectureContext() {
    const studentName = document.querySelector('.f-name')?.innerText?.trim() || '건축학도';
    const heroTitle = document.querySelector('.hero-title')?.innerText?.replace(/\n/g, ' ') || '';
    const heroDesc = document.querySelector('.hero-desc')?.innerText?.trim() || '';

    const projectsSummary = projectsData.map((p, idx) => `
[프로젝트 ${idx + 1}: ${p.title}]
- 분야/학기: ${p.category} (${p.year})
- 대지 위치: ${p.location}
- 규모/연면적: ${p.area}
- 구조 및 주재료: ${p.structure}
- 설계 개념(Design Statement): ${p.concept}
`).join('\n');

    const partsSummary = Object.entries(partAnnotations || {}).map(([key, val]) => `
• ${val.title}: ${val.desc}`).join('');

    return {
        studentName,
        text: `
[학생 프로필]
- 작성자: ${studentName}
- 설계 철학 및 소개: ${heroTitle} / ${heroDesc}

[등록된 프로젝트 상세 데이터]
${projectsSummary}

[3D 매싱 공간 조닝 설명]
${partsSummary}
`
    };
}

async function resolveWorkingEndpoint(apiKey) {
    let cached = localStorage.getItem('archi_gemini_endpoint');
    if (cached) return cached;

    // 1) ListModels API를 통해 현재 키가 지원하는 최적 모델(3.5 lite 등) 동적 탐색
    try {
        const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`);
        if (res.ok) {
            const data = await res.json();
            const genModels = (data.models || []).filter(m => 
                m.supportedGenerationMethods && m.supportedGenerationMethods.includes('generateContent')
            );
            // 3.5 lite, flash-lite, 2.0-flash 순서로 가볍고 빠른 모델 우선 선택
            const preferred = genModels.find(m => m.name.includes('3.5') && m.name.includes('lite'))
                           || genModels.find(m => m.name.includes('flash-lite'))
                           || genModels.find(m => m.name.includes('2.0-flash-lite'))
                           || genModels.find(m => m.name.includes('2.0-flash'))
                           || genModels.find(m => m.name.includes('flash'))
                           || genModels[0];
            if (preferred) {
                const endpoint = `https://generativelanguage.googleapis.com/v1beta/${preferred.name}:generateContent`;
                localStorage.setItem('archi_gemini_endpoint', endpoint);
                console.log('[Gemini] Optimal model detected:', preferred.name);
                return endpoint;
            }
        }
    } catch (e) {
        console.warn('[Gemini] ListModels query skipped:', e);
    }

    return "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-lite:generateContent";
}

async function fetchGeminiAnswer(prompt) {
    // 💡 학생이 입력한 projectsData를 실시간으로 추출하여 프롬프트 컨텍스트에 자동 결합
    const ctx = buildArchitectureContext();
    const systemInstruction = `
당신은 건축학도 '${ctx.studentName}'의 포트폴리오를 대변하는 친절하고 전문적인 'AI 건축 도슨트'입니다.
다음은 학생이 웹사이트에 직접 등록한 공식 설계 데이터와 프로젝트 정보입니다:

${ctx.text}

[지침]:
1. 방문자의 질문에 대해 위 등록된 프로젝트 데이터 및 3D 매싱 정보를 최우선 근거로 활용하여 전문적이면서도 알기 쉽게 설명하세요.
2. 등록되지 않은 허위 사실을 지어내지 마시고, 데이터에 있는 실제 대지, 구조, 설계 의도(Concept)를 인용하세요.
3. 3~4문장 이내의 친절하고 명확한 한국어로 정중하게(해요체) 답변하세요.
`;

    const requestBody = {
        contents: [
            {
                role: "user",
                parts: [
                    { text: `${systemInstruction}\n\n[방문자 질문]: ${prompt}` }
                ]
            }
        ]
    };

    // 지원 모델 후보군 (Gemini 3.5 Lite / Flash-Lite / 2.0 Flash 계열 우선 순회)
    const candidates = [
        localStorage.getItem('archi_gemini_endpoint'),
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-lite:generateContent",
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent",
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent",
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent",
        "https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash:generateContent"
    ].filter(Boolean);

    const uniqueCandidates = [...new Set(candidates)];
    let lastError = null;

    for (const baseEndpoint of uniqueCandidates) {
        try {
            const url = `${baseEndpoint}?key=${userGeminiApiKey}`;
            const res = await fetch(url, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(requestBody)
            });

            if (res.ok) {
                const data = await res.json();
                if (data.candidates && data.candidates[0]?.content?.parts?.[0]?.text) {
                    localStorage.setItem('archi_gemini_endpoint', baseEndpoint);
                    return data.candidates[0].content.parts[0].text;
                }
            } else {
                const errJson = await res.json().catch(() => ({}));
                lastError = new Error(errJson.error?.message || `HTTP ${res.status}`);
                // 404(모델 미지원) 또는 지원 중단된 구버전 모델일 경우 다음 최신 모델 시도
                if (res.status === 404 || errJson.error?.message?.includes('not found') || errJson.error?.message?.includes('not supported')) {
                    continue;
                } else {
                    throw lastError;
                }
            }
        } catch (err) {
            lastError = err;
            if (err.message?.includes('not found') || err.message?.includes('not supported') || err.message?.includes('404')) {
                continue;
            }
            throw err;
        }
    }

    throw lastError || new Error("지원되는 Gemini 모델을 찾을 수 없습니다.");
}

// 5-8. API 설정 오버레이 제어
function openChatConfig() {
    document.getElementById('cfg-gemini-key').value = userGeminiApiKey;
    document.getElementById('cb-config-overlay').classList.add('show');
}

function closeChatConfig() {
    document.getElementById('cb-config-overlay').classList.remove('show');
}

async function saveApiKey() {
    const key = document.getElementById('cfg-gemini-key').value.trim();
    if (!key) {
        alert('API Key를 입력해주세요. 키가 없으시면 [룰베이스 모드로 초기화]를 선택하세요.');
        return;
    }
    userGeminiApiKey = key;
    localStorage.setItem('archi_gemini_key', key);
    localStorage.removeItem('archi_gemini_endpoint');
    
    // 키 유효성 및 최적 모델 사전 검색
    await resolveWorkingEndpoint(key);
    
    updateModeBadge();
    closeChatConfig();
    appendChatMessage('bot', '✨ <strong>Gemini AI 연동 완료!</strong><br>이제 자유롭게 무엇이든 질문해 보세요. 포트폴리오 도슨트가 실시간으로 분석하여 답해드립니다.');
}

function resetToRuleMode() {
    userGeminiApiKey = '';
    localStorage.removeItem('archi_gemini_key');
    localStorage.removeItem('archi_gemini_endpoint');
    document.getElementById('cfg-gemini-key').value = '';
    updateModeBadge();
    closeChatConfig();
    appendChatMessage('bot', '🔄 <strong>룰베이스 모드로 전환되었습니다.</strong><br>API 키 없이도 주요 추천 질문 칩에 대한 사전 검증된 설계 해설을 언제든 확인하실 수 있습니다.');
}

function updateModeBadge() {
    const badge = document.getElementById('cb-mode-badge');
    if (!badge) return;
    if (userGeminiApiKey) {
        badge.className = 'cb-status ai-mode';
        badge.innerText = '✨ Gemini AI 모드';
    } else {
        badge.className = 'cb-status rule-mode';
        badge.innerText = '🟢 룰베이스 모드';
    }
}

// Init everything once DOM is ready
window.addEventListener('DOMContentLoaded', () => {
    selectMassElement('overall');
    switchBriefing('concept');
    updateModeBadge();
});
