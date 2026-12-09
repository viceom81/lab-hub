# 지구별 LAB 통합 관리 — 앱 주소

https://viceom81.github.io/lab-hub/

이 저장소는 **설치용 앱 틀**만 담아요. 실제 허브 화면과 코드는 [`viceom81/meal-tray`](https://github.com/viceom81/meal-tray)의 `hub/` 폴더에 있고, 이 틀이 그 화면을 창(iframe)에 띄워요.

## 왜 따로 있나요
같은 사이트에서 정문 상황판 앱의 구역(scope)이 `/meal-tray/` 전체예요. 허브를 `/meal-tray/hub/`에서 설치하면 두 앱 구역이 겹쳐서, 허브 앱을 켰는데 정문 상황판이 나오는 일이 있었어요(2026-12-09). 이 저장소의 앱 구역은 `/lab-hub/`라서 겹치지 않아요.

## 파일
| 파일 | 하는 일 |
|---|---|
| `index.html` | 앱 틀. `/meal-tray/hub/`를 화면 가득 띄워요 |
| `shell.js` | 주소 꼬리(#/send 등) 넘기기, 허브 안 「앱으로 설치」 단추 부탁을 받아 설치 창 띄우기 |
| `manifest.webmanifest` | 앱 이름·아이콘·구역(`./` = `/lab-hub/`) |
| `sw.js` | 앱 틀 파일만 보관(허브 자료는 보관하지 않아요) |

학생 정보·비밀번호·관리자 번호는 이 저장소에 넣지 않아요(공개 저장소).
