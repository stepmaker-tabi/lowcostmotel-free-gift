# 당근자판기 · 소액숙박창업 무료특강 10기 참여자 혜택 페이지

라이브 참여자가 공통 비밀번호를 입력하면 혜택 7종(창업 스타터 패키지 3종 + 숙박업 분석 프로그램 4종)이 함께 열리는 정적 페이지입니다.

## 화면 구성
1. 히어로 + 비밀번호 입력
2. 무료특강 목차 (소액숙박업 월 3천 현금흐름 5가지 방법)
3. 창업 스타터 패키지 3종 (전자책 2권 · 입지분석 AI 프롬프트 · 한옥 체험업 체크리스트)
4. 숙박업 분석 프로그램 4종 (호스텔 인사이트 지도 · 입지 분석 인사이트 · AI 호스텔 검토기 · 모텔 매출 계산기, 사용 영상 포함)

## 링크·비밀번호 넣기
혜택 링크는 비밀번호로 암호화되어 `public/assets/benefits.enc.json`에만 저장됩니다.

1. `tools/links.json`에 각 혜택의 `url`(바로가기)과 `guide`(사용 안내) 주소를 넣습니다. 비워두면 '링크 준비 중'으로 표시됩니다.
2. 터미널에서 `pip install cryptography` 후 `python3 tools/encrypt.py 실제비밀번호`를 실행합니다.
3. 새로 만들어진 `public/assets/benefits.enc.json`을 커밋합니다.

`tools/links.json`은 `.gitignore`에 들어 있어 저장소에 올라가지 않습니다. 실제 비밀번호를 README나 저장소에 적지 마세요.

## Vercel 배포
| 항목 | 설정 |
| --- | --- |
| Framework Preset | Other |
| Root Directory | 저장소 루트 (`.`) |
| Build Command | 비워두기 |
| Output Directory | `public` |

## 로컬 확인
`python3 -m http.server 8000 --directory public` 실행 후 `http://localhost:8000`을 엽니다. 비밀번호 확인은 Web Crypto를 쓰므로 HTTPS 주소나 localhost에서 확인하세요.

## 운영 메모
- 공통 비밀번호를 아는 사람은 누구나 링크를 볼 수 있습니다. 개별 회원 인증은 포함하지 않습니다.
- `benefits.enc.json`이 없으면 혜택을 열 수 없습니다.
