// js/main.js

document.addEventListener("DOMContentLoaded", () => {
    const pcHeader = document.querySelector("header.pc-header");
    const speakersSection = document.getElementById("speakers");

    if (pcHeader && speakersSection) {
        const handleHeaderBackground = () => {
            const speakersRect = speakersSection.getBoundingClientRect();

            if (speakersRect.top <= 200) {
                pcHeader.classList.remove("bg-transparent");
                pcHeader.classList.add("bg-black/90", "backdrop-blur-md", "shadow-lg");
            } else {
                pcHeader.classList.remove("bg-black/90", "backdrop-blur-md", "shadow-lg");
                pcHeader.classList.add("bg-transparent");
            }
        };
        window.addEventListener("scroll", handleHeaderBackground);
        handleHeaderBackground();
    }
});

// D-Day 실시간 카운트다운 기능
function updateCountdown() {
    const targetDate = new Date('2027-02-17T12:00:00');
    const now = new Date();
    const diff = targetDate - now;

    const daysEl = document.getElementById('cd-days');
    const hoursEl = document.getElementById('cd-hours');
    const minsEl = document.getElementById('cd-mins');
    const labelEl = document.getElementById('cd-label');

    if (!daysEl || !hoursEl || !minsEl) return;

    if (diff <= 0) {
        // 수련회가 이미 시작되었거나 지난 경우
        daysEl.textContent = '00';
        hoursEl.textContent = '00';
        minsEl.textContent = '00';
        if (labelEl) labelEl.textContent = '수련회가 진행 중입니다! 🔥';
        return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

    daysEl.textContent = String(days).padStart(2, '0');
    hoursEl.textContent = String(hours).padStart(2, '0');
    minsEl.textContent = String(mins).padStart(2, '0');
}

updateCountdown();
setInterval(updateCountdown, 1000);

document.addEventListener("DOMContentLoaded", () => {
    const slider = document.getElementById("speaker-slider");
    const tabs = document.querySelectorAll(".speaker-tab-btn");
    const panels = document.querySelectorAll(".speaker-slide-panel");

    if (!slider || tabs.length === 0) return;

    tabs.forEach((tab) => {
        tab.addEventListener("click", () => {
            const targetId = tab.getAttribute("data-target");
            const targetPanel = document.getElementById(targetId);

            if (targetPanel) {
                slider.scrollTo({
                    left: targetPanel.offsetLeft,
                    behavior: "smooth"
                });
            }
        });
    });
    const observerOptions = {
        root: slider,
        threshold: 0.6
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                const activeId = entry.target.id;

                tabs.forEach((tab) => {
                    if (tab.getAttribute("data-target") === activeId) {
                        tab.classList.add("active");
                    } else {
                        tab.classList.remove("active");
                    }
                });
            }
        });
    }, observerOptions);

    panels.forEach((panel) => observer.observe(panel));
});

// 타임테이블 데이터 구조 정의
const timetableData = {
    day1: [
        { time: "12:00", title: "등록", desc: "사전등록 확인 및 현장등록" },
        { time: "13:00", title: "개회 예배", desc: "포항중앙침례교회 김중식 목사" },
        { time: "14:00", title: "오리엔테이션", desc: "광고 및 주의사항 안내" },
        { time: "14:30", title: "Concert", desc: "제이어스 현지혜 간사" },
        { time: "16:30", title: "Special: 크리스천의 결혼과 연애", desc: "정상미 사모" },
        { time: "17:30", title: "저녁식사", desc: "" },
        { time: "19:00", title: "Session 1", desc: "Holy United, 제이어스 김준영 대표" }
    ],
    day2: [
        { time: "10:00", title: "Session 2", desc: "Holy United, 한동대 노규석 목사" },
        { time: "12:30", title: "점심식사", desc: "" },
        { time: "13:30", title: "Concert", desc: "Mentor Crew" },
        { time: "15:30", title: "소그룹 모임", desc: "" },
        { time: "16:30", title: "Special", desc: "포항동부교회 김영걸 목사" },
        { time: "17:30", title: "저녁식사", desc: "" },
        { time: "19:00", title: "Session 3", desc: "아가파오, 김무열 목사" }
    ],
    day3: [
        { time: "10:00", title: "Session 4", desc: "Holy United, 넘치는교회 이창호 목사" },
        { time: "12:30", title: "점심식사", desc: "" },
        { time: "13:30", title: "Session 5", desc: "Holy United, 빌라델비아교회 정이호 목사" },
        { time: "16:30", title: "Special", desc: "한동대 박성진 총장" },
        { time: "17:30", title: "저녁식사", desc: "" },
        { time: "19:00", title: "Session 6", desc: "아가파오, 김무열 목사" }
    ]
};


// 등록 방법 탭 전환 기능
const regTabBtns = document.querySelectorAll('.reg-tab-btn');
const regContents = document.querySelectorAll('.reg-content');

regTabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const targetId = btn.getAttribute('data-target');

        // 모든 버튼 스타일 초기화 (비활성 상태로)
        regTabBtns.forEach(b => {
            b.classList.remove('bg-[#6a0607]', 'text-white', 'shadow-sm');
            b.classList.add('bg-slate-100', 'text-slate-600', 'hover:bg-slate-200');
        });

        btn.classList.remove('bg-slate-100', 'text-slate-600', 'hover:bg-slate-200');
        btn.classList.add('bg-[#6a0607]', 'text-white', 'shadow-sm');
        regContents.forEach(content => {
            if (content.id === targetId) {
                content.classList.remove('hidden');
            } else {
                content.classList.add('hidden');
            }
        });
    });
});

function renderDynamicFee() {
    const feeTextElement = document.getElementById('feeText');
    const feeBadgeElement = document.getElementById('feeBadge');

    if (!feeTextElement) return;
    const now = new Date();

    const firstEnd = new Date('2027-01-04T23:59:59');
    const secondEnd = new Date('2027-01-11T23:59:59');
    const lastEnd = new Date('2027-01-18T23:59:59');
    const badge1 = document.getElementById('feeBadge1');
    const badge2 = document.getElementById('feeBadge2');
    const badge3 = document.getElementById('feeBadge3');

    if (now <= firstEnd) {
        // 1차 사전등록 7만원
        feeTextElement.innerHTML = `1인 <span class="text-amber-600 font-bold">70,000원</span> <span class="text-xs text-slate-400 line-through">(정가 90,000원)</span>`;
        badge1.innerText = "🔥 1차 사전등록 기간 (~1/4)";
        badge1.className = "px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-700";
        badge2.innerText = "숙박 미포함";
        badge2.className = "px-2 py-0.5 rounded text-[10px] font-bold bg-rose-100 text-rose-400";
        badge3.innerText = "중식,석식 제공";
        badge3.className = "px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-600";

    } else if (now <= secondEnd) {
        // 2차 사전등록 7만5천원
        feeTextElement.innerHTML = `1인 <span class="text-slate-900 font-bold">75,000원</span>`;
        if (feeBadgeElement) {
            feeBadgeElement.innerText = "🔥 2차 사전등록 기간 (~1/11)";
            feeBadgeElement.className = "inline-block mt-1 px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-700";
        }
    } else if (now <= lastEnd) {
        // 3차 사전등록 8만원
        feeTextElement.innerHTML = `1인 <span class="text-slate-900 font-bold">80,000원</span>`;
        if (feeBadgeElement) {
            feeBadgeElement.innerText = "🔥 3차 사전등록 기간 (~1/18)";
            feeBadgeElement.className = "inline-block mt-1 px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-700";
        }
    } else {
        feeTextElement.innerHTML = `1인 <span class="text-rose-600 font-bold">90,000원 (일일등록: 50,000원)</span>`;
        if (feeBadgeElement) {
            feeBadgeElement.innerText = "⚠️ 사전접수가 마감되었습니다";
            feeBadgeElement.className = "inline-block mt-1 px-2 py-0.5 rounded text-[10px] font-bold bg-rose-100 text-rose-700";
        }
    }
}

document.addEventListener('DOMContentLoaded', function () {
    renderDynamicFee();
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    Object.keys(timetableData).forEach(dayKey => {
        const container = document.getElementById(dayKey);
        if (!container) return;

        let html = '';
        timetableData[dayKey].forEach(item => {
            const isHighlight = item.title.includes('Session');

            html += `
            <div class="flex items-start gap-3 p-2.5 rounded-lg border transition-all ${isHighlight
                    ? 'bg-[#451919] border-[#451919] text-white shadow-sm'
                    : 'bg-slate-50 border-slate-200 text-slate-800'
                }">
                <!-- 시간 뱃지 -->
                <span class="text-xs font-bold px-2 py-0.5 rounded shrink-0 ${isHighlight ? 'bg-white text-[#6a0607]' : 'bg-white text-[#6a0607] border border-slate-200'
                }">
                    ${item.time}
                </span>

                <!-- 제목 및 설명 -->
                <div>
                    <p class="text-xs font-bold ${isHighlight ? 'text-white ' : 'text-slate-800'}">
                        ${item.title}
                    </p>
                    ${item.desc ? `<p class="text-[11px] mt-0.5 ${isHighlight ? 'text-white' : 'text-slate-500'}">${item.desc}</p>` : ''}
                </div>
            </div>
        `;
        });
        container.innerHTML = html;
    });

    const bankAccount = "3333-01-2345678";
    function copyAccount() {
        navigator.clipboard.writeText(bankAccount).then(() => {
            showToast("계좌번호가 클립보드에 복사되었습니다!");
        }).catch(() => {
            showToast("계좌번호 복사에 실패했습니다.");
        });
    }

    const copyBankBtn = document.getElementById('copyBankBtn');
    const quickCopyBtn = document.getElementById('quickCopyBtn');
    if (copyBankBtn) copyBankBtn.addEventListener('click', copyAccount);
    if (quickCopyBtn) quickCopyBtn.addEventListener('click', copyAccount);

    function showToast(message) {
        const toast = document.getElementById('toast');
        const toastMsg = document.getElementById('toastMsg');
        if (toast && toastMsg) {
            toastMsg.innerText = message;
            toast.classList.remove('opacity-0');
            toast.classList.add('opacity-100');
            setTimeout(() => {
                toast.classList.remove('opacity-100');
                toast.classList.add('opacity-0');
            }, 2500);
        }
    }


    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetDay = btn.getAttribute('data-day');

            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            tabContents.forEach(content => {
                if (content.id === targetDay) {
                    content.classList.remove('hidden');
                } else {
                    content.classList.add('hidden');
                }
            });
        });
    });

    document.querySelectorAll('.faq-toggle').forEach(toggle => {
        toggle.addEventListener('click', () => {
            const answer = toggle.nextElementSibling;
            const icon = toggle.querySelector('[data-lucide="chevron-down"]');

            answer.classList.toggle('hidden');
            if (icon) {
                icon.classList.toggle('rotate-180');
            }
        });
    });

    const formTabBtns = document.querySelectorAll('.form-tab-btn');
    const formContents = document.querySelectorAll('.form-content');

    formTabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.getAttribute('data-target');

            formTabBtns.forEach(b => {
                b.classList.remove('bg-[#6a0607]', 'text-white', 'shadow-sm');
                b.classList.add('bg-slate-100', 'text-slate-600', 'hover:bg-slate-200');
            });

            btn.classList.remove('bg-slate-100', 'text-slate-600', 'hover:bg-slate-200');
            btn.classList.add('bg-[#6a0607]', 'text-white', 'shadow-sm');

            formContents.forEach(form => {
                if (form.id === targetId) {
                    form.classList.remove('hidden');
                } else {
                    form.classList.add('hidden');
                }
            });
        });
    });

    document.querySelectorAll('.phone-input').forEach(input => {
        input.addEventListener('input', function (e) {
            let val = e.target.value.replace(/[^0-9]/g, '');
            let formatted = '';
            if (val.length < 4) {
                formatted = val;
            } else if (val.length < 8) {
                formatted = val.substring(0, 3) + '-' + val.substring(3);
            } else {
                formatted = val.substring(0, 3) + '-' + val.substring(3, 7) + '-' + val.substring(7, 11);
            }
            e.target.value = formatted;
        });
    });

    const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbzkO5AMBzyAaYcGOXhjQulrkuUrkThDLZbIWbTcRVntraAtl6d705hg4boIpmiQBqDevA/exec';

    // 개인 폼 제출
    const individualForm = document.getElementById('individualForm');
    if (individualForm) {
        individualForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const formData = {
                type: 'individual',
                name: document.getElementById('name').value.trim(),
                phone: document.getElementById('phone').value.trim(),
                group: document.getElementById('group').value.trim(),
                gender: document.getElementById('gender').value,
                department: document.getElementById('department').value,
                birth: document.getElementById('birth').value.trim(),
                depositor: document.getElementById('depositor').value.trim(),
            };
            handleFormSubmit(individualForm, formData, 'submitIndividualBtn');
        });
    }

    // 단체 폼 제출
    const groupForm = document.getElementById('groupForm');
    if (groupForm) {
        groupForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const formData = {
                type: 'group',
                groupOrgName: document.getElementById('groupOrgName').value.trim(),
                groupLeaderName: document.getElementById('groupLeaderName').value.trim(),
                groupCount: document.getElementById('groupCount').value,
                groupLeaderPhone: document.getElementById('groupLeaderPhone').value.trim(),
                groupDepositor: document.getElementById('groupDepositor').value.trim(),
            };
            handleFormSubmit(groupForm, formData, 'submitGroupBtn');
        });
    }

    function showSubmitModal(message, onClose) {
        const modal = document.getElementById('submitModal');
        const msgEl = document.getElementById('submitModalMessage');
        const closeBtn = document.getElementById('submitModalCloseBtn');

        if (!modal || !msgEl || !closeBtn) {
            alert(message);
            if (typeof onClose === 'function') onClose();
            return;
        }

        msgEl.textContent = message;
        modal.classList.remove('hidden');
        modal.classList.add('flex');

        const handleClose = () => {
            modal.classList.add('hidden');
            modal.classList.remove('flex');
            closeBtn.removeEventListener('click', handleClose);
            if (typeof onClose === 'function') onClose();
        };

        closeBtn.addEventListener('click', handleClose);
    }

    async function handleFormSubmit(formElement, formData, btnId) {
        const btn = document.getElementById(btnId);
        const typeLabel = formData.type === 'group' ? '단체' : '개인';
        const originalBtnHtml = `<i data-lucide="send" class="w-4 h-4"></i> ${typeLabel} 참가 신청하기`;

        if (btn) {
            btn.disabled = true;
            btn.innerHTML = `접수 중입니다...`;
        }

        try {
            await fetch(GOOGLE_SCRIPT_URL, {
                method: 'POST',
                mode: 'no-cors',
                headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                body: JSON.stringify(formData)
            });

            showSubmitModal(
                `${typeLabel} 참가 신청이 완료되었습니다!\n가등록비 납부 후 등록이 확정됩니다.`,
                () => formElement.reset()
            );
        } catch (err) {
            console.error(err);
            showSubmitModal('신청 중 오류가 발생했습니다.\n잠시 후 다시 시도해 주세요.');
        } finally {
            if (btn) {
                btn.disabled = false;
                btn.innerHTML = originalBtnHtml;
            }
            if (typeof lucide !== 'undefined') {
                lucide.createIcons();
            }
        }
    }
});


document.addEventListener("DOMContentLoaded", () => {
    const faqData = [
        {
            q: "부분 참석도 가능한가요?",
            a: "네 가능합니다. 단, 사전접수는 불가능하며 현장접수 부탁드립니다. (일일등록비: 5만원)"
        },
        {
            q: "간식을 챙겨가도 괜찮은가요?",
            a: "본당 내에는 물과 간단한 사탕류 외에는 반입이 불가합니다. 카페 음료 및 외부 음식은 예배당 밖에서 취식해주시기 바랍니다."
        },
        {
            q: "타지에서 참석합니다. 소개해주실 숙소가 있나요?",
            a: "이요한 회장(010-5522-5391)에게 개별 문의 부탁드립니다."
        }
    ];

    const faqListContainer = document.getElementById("faq-list");

    if (faqListContainer) {
        faqListContainer.innerHTML = faqData.map(item => `
            <div class="faq-card bg-slate-50 border border-slate-200/80 border-2xl overflow-hidden transition-all">
                <button class="faq-btn w-full px-6 py-5 text-left flex items-center justify-between gap-4 font-bold text-slate-900 text-sm md:text-base">
                    <span>${item.q}</span>
                    <i data-lucide="chevron-down" class="w-5 h-5 text-slate-500 transition-transform duration-200 shrink-0"></i>
                </button>
                <div class="faq-content hidden px-6 pb-5 text-xs md:text-sm text-slate-600 leading-relaxed border-t border-slate-200/50 pt-4">
                    ${item.a}
                </div>
            </div>
        `).join('');
        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
        }

        const faqButtons = document.querySelectorAll(".faq-btn");
        faqButtons.forEach((btn) => {
            btn.addEventListener("click", () => {
                const card = btn.closest(".faq-card");
                const content = card.querySelector(".faq-content");
                const isOpen = !content.classList.contains("hidden");

                content.classList.toggle("hidden", isOpen);
                const svg = btn.querySelector("svg");
                if (svg) {
                    svg.style.transform = isOpen ? "rotate(0deg)" : "rotate(180deg)";
                }
            });
        });
    }
});