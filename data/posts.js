/**
 * ============================================================
 * 인스타 프로필 연동 다운로드 허브 - 설정 및 게시물 데이터
 * 새 게시물을 올릴 때 POSTS 배열의 맨 위에 객체 1개만 추가하세요.
 * ============================================================
 */

window.SITE_CONFIG = {
  handle: "@your.instagram",
  name: "미니멀 아카이브",
  bio: "인스타 게시물 속 HTML 템플릿과 PDF 안내자료를 무료로 공유합니다.",
  avatarText: "M.",          // 프로필 이미지가 없을 때 표시되는 이니셜
  avatarImage: "",           // 이미지 사용 시 예: "assets/profile.jpg"
  verified: true,
  instagramUrl: "https://instagram.com/",
  footerNote: "모든 자료는 개인 비상업적 용도로 자유롭게 활용하실 수 있습니다.",
  categories: ["전체", "템플릿", "체크리스트", "가이드", "대시보드"]
};

window.POSTS = [
  {
    id: "004",
    isNew: true,
    title: "2026 연간 루틴 & 습관 트래커 키트",
    shortTitle: "2026 루틴\n트래커 키트",
    category: "템플릿",
    date: "2026.12.07",
    thumbnail: "", // 실제 썸네일 적용 시 예: "posts/004/thumb.jpg"
    cardBg: "linear-gradient(145deg, #F4F4F5 0%, #E4E4E7 100%)",
    cardTextColor: "#18181B",
    description:
      "설치 없이 브라우저에서 바로 체크하고 자동 저장되는 미니멀 습관 트래커 HTML 템플릿과, 루틴 설계법이 담긴 PDF 안내서입니다.",
    includes: [
      "인터랙티브 루틴 트래커 (HTML · 자동저장 지원)",
      "루틴 설계 & 활용 가이드 (PDF · 8페이지)",
      "모바일 홈 화면 추가 방법 안내 포함"
    ],
    templateUrl: "posts/001/template.html",
    downloadHtmlUrl: "posts/001/template.html",
    downloadFileName: "004-routine-tracker.html",
    pdfUrl: "posts/001/guide.html", // 실제 배포 시 "posts/004/guide.pdf"로 교체
    pdfSize: "2.4 MB",
    htmlSize: "14 KB"
  },
  {
    id: "003",
    isNew: false,
    title: "주간 우선순위 3-3-3 플래너",
    shortTitle: "주간 3-3-3\n플래너",
    category: "대시보드",
    date: "2026.12.04",
    thumbnail: "",
    cardBg: "linear-gradient(145deg, #EFF6FF 0%, #DBEAFE 100%)",
    cardTextColor: "#1E3A8A",
    description:
      "하루 핵심 목표 3가지에만 집중할 수 있도록 만든 가벼운 웹 플래너와 주간 회고 PDF 워크시트입니다.",
    includes: [
      "3-3-3 데일리 집중 플래너 (HTML)",
      "인쇄 & 굿노트용 주간 회고지 (PDF)",
      "우선순위 정하는 3단계 기준표"
    ],
    templateUrl: "posts/001/template.html",
    downloadHtmlUrl: "posts/001/template.html",
    downloadFileName: "003-weekly-planner.html",
    pdfUrl: "posts/001/guide.html",
    pdfSize: "3.1 MB",
    htmlSize: "18 KB"
  },
  {
    id: "002",
    isNew: false,
    title: "깔끔한 카드뉴스 타이포그래피 치트시트",
    shortTitle: "카드뉴스\n타이포 치트시트",
    category: "가이드",
    date: "2026.11.29",
    thumbnail: "",
    cardBg: "linear-gradient(145deg, #F5F3FF 0%, #EDE9FE 100%)",
    cardTextColor: "#4C1D95",
    description:
      "한글/영문 무료 폰트 조합과 자간·행간 황금비율을 바로 비교해 볼 수 있는 HTML 미리보기 툴과 PDF 정리본입니다.",
    includes: [
      "실시간 폰트 비율 테스트기 (HTML)",
      "상업용 무료 폰트 조합 10선 (PDF)",
      "인스타 4:5 안전 여백 가이드"
    ],
    templateUrl: "posts/001/template.html",
    downloadHtmlUrl: "posts/001/template.html",
    downloadFileName: "002-typo-cheatsheet.html",
    pdfUrl: "posts/001/guide.html",
    pdfSize: "4.6 MB",
    htmlSize: "12 KB"
  },
  {
    id: "001",
    isNew: false,
    title: "콘텐츠 업로드 전 최종 체크리스트",
    shortTitle: "업로드 최종\n체크리스트",
    category: "체크리스트",
    date: "2026.11.22",
    thumbnail: "",
    cardBg: "linear-gradient(145deg, #ECFDF5 0%, #D1FAE5 100%)",
    cardTextColor: "#065F46",
    description:
      "릴스·카드뉴스 발행 직전 1분 만에 점검하는 인터랙티브 체크리스트와 첫 3초 후킹 문장 모음 PDF입니다.",
    includes: [
      "원클릭 발행 점검 체크리스트 (HTML)",
      "릴스 후킹 문장 패턴 20선 (PDF)",
      "프로필 유입 전환 동선 요약"
    ],
    templateUrl: "posts/001/template.html",
    downloadHtmlUrl: "posts/001/template.html",
    downloadFileName: "001-upload-checklist.html",
    pdfUrl: "posts/001/guide.html",
    pdfSize: "1.9 MB",
    htmlSize: "11 KB"
  }
];
