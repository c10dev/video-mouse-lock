# Video Lock

전체화면 영상에서 상단 바, 하단 바, 그라데이션, 오버레이를 숨긴 채로 고정하는 Chrome 확장 프로그램이다.

![잠금 없이는 마우스를 움직일 때마다 컨트롤 바가 자막을 가리고, 잠그면 마우스를 움직여도 화면만 남는다](docs/demo.gif)

위 그림은 동작을 흉내 낸 애니메이션이다. YouTube나 치지직의 실제 화면이 아니다.

## 지원 사이트

- YouTube (`www.youtube.com`)
- Chzzk (`chzzk.naver.com`)

## 설치

1. 이 저장소를 내려받는다.
2. Chrome에서 `chrome://extensions` 를 연다.
3. 오른쪽 위 "개발자 모드"를 켠다.
4. "압축해제된 확장 프로그램을 로드합니다"를 누른다.
5. 이 폴더를 고른다.

## 사용법

- 전체화면에서 오른쪽 위 잠금 버튼을 누르면 컨트롤이 숨겨진다. 다시 누르면 풀린다.
- `Alt+L`(Mac은 `Option+L`)로도 잠그고 풀 수 있다.
- 잠금 중에도 키보드 조작(스페이스로 일시정지, 방향키로 넘기기)은 그대로 된다. 컨트롤 바는 나오지 않는다.
- 잠금 중에는 화면 오른쪽 위 모서리(핫존, 80px)에 마우스를 올리면 버튼이 흐리게 나타난다.

## 옵션

확장 프로그램 아이콘의 팝업에서 바꾼다.

- 전체화면을 나가면 잠금 해제 (기본 켜짐)
- 잠금 중 영상 클릭 막기 (기본 꺼짐)

## 알려진 한계

- YouTube는 컨트롤이 숨겨진 동안에도 자막을 위로 띄운 채 둘 수 있다.
- 사이트의 클래스 이름이 바뀔 수 있다. 선택자는 `src/core.js` 의 `ADAPTERS` 에 있다.
- 다른 사이트의 기본 `<video controls>` 는 범위 밖이다.

## 테스트

```
npm install
npm test
xvfb-run -a npm run test:e2e
```

e2e가 브라우저가 없다고 하면 `npx playwright install chromium` 을 먼저 실행한다.

## 배포

```
npm run icons   # icons/icon.svg 를 바꿨을 때만
npm run pack
```

- `npm run pack` 은 `dist/video-lock-<버전>.zip` 을 만든다. 이 zip을 Chrome 웹 스토어에 올린다.
- 스토어 등록 문안은 [store/listing.md](store/listing.md) 에 있다.
- 개인정보 처리방침은 [PRIVACY.md](PRIVACY.md) 에 있다.

## 라이선스

Apache License 2.0
