# 하나상사 공식 웹사이트

해외 산업부품 정식 수입·세금계산서 납품 — 하나상사의 정적 웹사이트입니다. 기존 아임웹 사이트(`talkwithkim78761.imweb.me`)를 대체합니다.

| 항목 | 값 |
| --- | --- |
| 배포 주소 | https://talkwithkim-cmd.github.io/hana-sangsa/ |
| 견적 요청 | https://talkwithkim-cmd.github.io/hana-sangsa/quote.html |
| 저장소 | https://github.com/talkwithkim-cmd/hana-sangsa (Public) |
| GitHub Pages | Source: `main` 브랜치 / `/ (root)` · HTTPS 적용 |

## 구성

| 파일 | 설명 |
| --- | --- |
| `index.html` | 메인 — 히어로·핵심 지표(10일/6시간)·오렌지 CTA 바·FAQ 5문항·“품번 하나로 시작하세요” 배너·푸터·약관 모달 |
| `quote.html` | 견적 요청서 (FormSubmit 연동, 사진 첨부·필수값 검증) |
| `thanks.html` | 제출 후 완료 안내 (`_next` 목적지, 검색 비노출) |
| `assets/style.css` | 전체 스타일 (다크 네이비 + 오렌지 `#E56C1E`) |
| `assets/main.js` | 모바일 메뉴·FAQ 아코디언·약관 모달·폼 검증·메일 대체 링크 |
| `assets/favicon.svg` | 파비콘 |
| `preview/` | 데스크톱·모바일 검증 스크린샷 (배포본에는 포함하지 않음) |

## 견적 요청 접수 방식

정적 호스팅이므로 별도 서버 없이 [FormSubmit](https://formsubmit.co)으로 메일을 보냅니다.

- 폼 `action`: `https://formsubmit.co/talkwithkim@gmail.com`
- `method="POST"`, `enctype="multipart/form-data"` — 고객이 부품·라벨 사진까지 첨부해 전송
- 숨김 필드: `_subject`( “[하나상사] 새 견적 요청이 접수되었습니다” ), `_template=table`, `_next=…/thanks.html`, `_replyto`(고객 이메일, 제출 시 자동 입력), `_honey`(스팸 방지)
- FormSubmit 자체 스팸 방지(CAPTCHA)는 기본값 그대로 켜 두었습니다.

### ⚠️ 첫 접수 때 한 번만 하면 되는 일

FormSubmit은 **첫 제출 때 수신 주소(talkwithkim@gmail.com)로 활성화 메일**을 보냅니다.
그 메일의 확인 버튼을 한 번 눌러야 이후 접수가 메일로 전달됩니다. (스팸함도 확인)
활성화 전에는 접수 알림이 오지 않으므로, 사이트를 공개한 뒤 테스트 견적 1건을 직접 넣어 확인하는 것을 권합니다.

## 고칠 때

1. 이 폴더의 파일을 고친다.
2. CSS·JS를 고쳤다면 `index.html`·`quote.html`·`thanks.html`의 `?v=20261209d` 부분을 새 값으로 바꾼다(브라우저 캐시 무효화, GitHub Pages가 자산을 10분간 캐시함).
3. 아래를 실행하면 1~2분 뒤 반영된다.

```bash
cd work/hana-sangsa-site
git add -A && git commit -m "수정 내용"
git push origin main
```

4. 확인: `curl -s -o /dev/null -w '%{http_code}' https://talkwithkim-cmd.github.io/hana-sangsa/quote.html`

## 페이지에 박혀 있는 값 (바뀌면 여러 곳 수정)

- **전화번호** `010-7699-0598` / `tel:01076990598` — 헤더 CTA, 히어로 CTA 바, 견적 페이지, 완료 페이지, 푸터, 약관 모달
- **이메일** `talkwithkim@gmail.com` — CTA 바 메일 문의, 폼 `action`, `_replyto` 안내, 푸터, 개인정보처리방침
- **사업자 정보** 상호·대표자·주소·사업자등록번호·통신판매업신고번호 — 세 페이지 푸터 + 개인정보처리방침
- **지표** 평균 납기 10일 · 견적 회신 6시간 이내 — 히어로, 완료 페이지, 견적 페이지 안내문, FAQ 4번

## 방문자 통계

현재 연결되어 있지 않습니다. 필요하면 GA4 측정 ID를 세 페이지 `<head>`에 넣으면 됩니다
(중개사 대출비서 사이트 `work/loan-service/`의 `add_ga.py` 방식 참고).
