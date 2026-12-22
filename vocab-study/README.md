# ISEE 단어 암기장

영어 단어장 1~5쪽(교재 p.12~14)의 단어 152개와 수학 용어 단어장 1~9쪽의 169개(먼저 외울 1~4쪽 78개 포함)를 듣고, 외우고, 테스트하는 정적 웹앱입니다.

- `data.js` 단어와 인쇄물 문제 9개
- `app.js` 외우기, 테스트, 오답 반복
- `audio.json` 단어별 MP3(base64). 영어는 Kokoro v0.19, 한국어는 Supertonic 3로 만든 합성 음성

`audio.json`을 fetch로 읽으므로 로컬에서는 `python3 -m http.server`로 열어야 합니다.
학습 기록은 브라우저 localStorage에만 저장됩니다.
단어를 추가하면 `audio.json`에도 음성을 추가해야 합니다. 없는 음성은 재생되지 않습니다.
