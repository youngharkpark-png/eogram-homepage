# ㈜이오그램 홈페이지 (www.25gram.com)

정적 HTML 사이트입니다. GitHub Pages가 이 저장소의 기본 브랜치 루트를 그대로 게시하며, `CNAME`이 도메인(www.25gram.com)을 연결합니다. 빌드 과정은 없습니다.

## 페이지
| 파일 | 내용 |
| --- | --- |
| `index.html` | 메인 — 회사 소개, 세 사업, 수행사례, 연혁, 파트너·고객 |
| `ontology.html` | 사업 ① AI·온톨로지 컨설팅 (OLSODa AI 딜리버리) |
| `data.html` | 사업 ② 데이터 컨설팅·구축 (국내·해외 ODA) |
| `solutions.html` | 사업 ③ AI 솔루션 — eo-insight, eo-SFA |
| `privacy.html` | 개인정보처리방침 |
| `404.html` | 없는 주소 안내 |

## 도입 상담 신청 팝업
- 모든 페이지의 "문의하기 · 도입 상담 신청 · 데모 신청" 버튼이 같은 팝업을 엽니다 (`assets/js/site.js`).
- 신청 내용은 FormSubmit(formsubmit.co)을 거쳐 **eogram@25gram.com** 으로 전달됩니다.
- **처음 한 번 확인 필요:** 첫 신청이 들어오면 FormSubmit이 eogram@25gram.com 으로 확인 메일을 보냅니다. 메일의 확인 버튼을 눌러야 이후 신청이 전달됩니다.
- 다른 메일 서비스를 쓰려면 `site.js` 위쪽의 `FORM_ENDPOINT` 한 줄만 바꾸면 됩니다. 전송이 실패하면 팝업이 "메일 앱으로 보내기"를 안내합니다.

## 고칠 때
- 글과 레이아웃은 각 HTML 파일에 있습니다. 공통 스타일과 모바일 대응은 `assets/css/site.css`입니다.
- 이미지는 `assets/img/`, 내려받기 자료는 `assets/docs/`에 있습니다.
