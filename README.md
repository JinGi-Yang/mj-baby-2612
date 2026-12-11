# 함께 쓰는 축하 카드 (GitHub Pages 읽기 전용판)

3D 팝업 축하 카드를 누구나 링크로 열어 볼 수 있게 만든 정적 웹페이지입니다.
로그인·앱 설치 없이 카카오톡 등으로 링크만 보내면 됩니다. (메모 작성은 불가, 보기 전용)

## 파일
| 파일 | 역할 |
|---|---|
| `index.html` | 페이지 |
| `app.js` | 3D 카드 엔진 |
| `shim.js` | 메모를 `card.json`에서 읽어오는 읽기 전용 어댑터 |
| `card.json` | **카드 종류와 메모 데이터** (이 파일만 바꾸면 됨) |
| `.nojekyll` | GitHub Pages가 파일을 그대로 쓰도록 하는 빈 파일 |

## 배포 (최초 1회)
1. GitHub에서 새 저장소 생성 (예: `card`) — **Public**
2. **Add file → Upload files** 로 이 폴더의 파일을 전부 업로드 → Commit
   - `.nojekyll`이 안 보이면 생략해도 동작합니다
3. **Settings → Pages → Build and deployment**
   - Source: `Deploy from a branch` / Branch: `main` · `/ (root)` → Save
4. 1~2분 뒤 주소가 나옵니다: `https://<아이디>.github.io/card/`

## 메모 넣기
1. Claude의 카드에서 서명을 다 받은 뒤 → **서명 방법 → 소유자 메뉴 → `card.json 내보내기`**
2. 복사된 내용을 GitHub의 `card.json`에 통째로 붙여넣기 (연필 아이콘 → 전체 교체 → Commit)
3. 1분쯤 뒤 같은 주소에 반영됩니다

## 이 카드에 들어간 내용 (card.json에서 수정)
- `title`: 로딩 화면 제목 / `copy`: 카드 표지·간판·종이 제목 문구
- `photo`: 종이에 붙는 폴라로이드 사진 (`src`, `caption`, 위치 `x`,`y`, 크기 `w`, 기울기 `rotate`)
- `notes[0]`: 축하 메시지 — `name`(마우스 올리면 보이는 이름), `t`(본문, 줄바꿈은 `\n`)
- 사진을 바꾸려면 `baby.jpg`를 같은 이름으로 덮어쓰면 됩니다 (세로 3:4 권장)

## card.json 형식
```json
{ "design": "baby", "notes": [ { "name": "홍길동", "items": [ ... ] } ] }
```
- `design`: `birthday`(생일) · `farewell`(송별) · `anniversary`(입사 기념일) · `baby`(출산 축하)
- 주소 뒤에 `?design=birthday` 를 붙이면 card.json과 상관없이 디자인을 바꿔 볼 수 있습니다
- 행사마다 카드를 따로 두려면 저장소를 하나 더 만들거나, 폴더를 나눠 올리면 됩니다 (`/card/kim/`, `/card/lee/` …)

## 참고
- 공개 저장소이므로 **아기 사진도 주소를 아는 사람에게 공개**됩니다. 저장소/주소 이름을 추측하기 어렵게 지으세요 (예: `mj-baby-2612`).
- 공개 저장소이므로 링크를 아는 사람은 누구나 볼 수 있습니다. 메모 내용과 이름도 공개됩니다.
- 폰에서 열고 **홈 화면에 추가**하면 앱처럼 저장해 둘 수 있습니다.
