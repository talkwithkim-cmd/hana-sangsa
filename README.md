# 하나상사 공식 웹사이트

해외 산업부품 정식 수입·세금계산서 납품 — 하나상사의 정적 웹사이트입니다.

- 배포 주소: https://talkwithkim-cmd.github.io/hana-sangsa/
- 견적 요청: https://talkwithkim-cmd.github.io/hana-sangsa/quote.html

## 구성

| 파일 | 설명 |
| --- | --- |
| `index.html` | 메인 (히어로·핵심 지표·CTA 바·FAQ 5문항·하단 배너·푸터) |
| `quote.html` | 견적 요청 폼 (FormSubmit 연동, 사진 첨부) |
| `thanks.html` | 폼 제출 후 완료 안내 (`_next` 목적지) |
| `assets/style.css` | 전체 스타일 (다크 네이비 + 오렌지 포인트) |
| `assets/main.js` | 메뉴·FAQ 아코디언·모달·폼 검증 |
| `assets/favicon.svg` | 파비콘 |

## 견적 요청 접수 방식

정적 호스팅이므로 별도 서버 없이 [FormSubmit](https://formsubmit.co)을 사용합니다.

- 폼 `action`: `https://formsubmit.co/talkwithkim@gmail.com`
- `method="POST"`, `enctype="multipart/form-data"` (사진 첨부 전송)
- `_subject`, `_template=table`, `_next=…/thanks.html`, `_replyto`(고객 이메일), `_honey`(스팸 방지)

### 첫 접수 시 확인 사항

FormSubmit은 **첫 제출 때 수신 주소(talkwithkim@gmail.com)로 활성화 링크 메일**을 보냅니다.
그 메일의 확인 버튼을 한 번 눌러야 이후 접수가 메일로 전달됩니다. (스팸함도 확인)

## 수정 방법

HTML/CSS를 고친 뒤 `main` 브랜치에 푸시하면 GitHub Pages가 자동으로 다시 배포합니다(1~2분).
