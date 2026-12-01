# Chrome Web Store listing draft

## 한국어

### 이름

Video Lock

### 짧은 설명 (62자, 한도 132자)

스토어는 짧은 설명을 `_locales/*/messages.json` 의 `extDescription` 에서 읽는다. 고칠 때는 거기서 고친다.

YouTube와 치지직 전체화면에서 영상 컨트롤을 숨긴 채 고정합니다. 버튼 한 번이나 Alt+L 로 잠급니다.

### 자세한 설명

Video Lock은 전체화면 영상에서 상단 바, 하단 바, 그라데이션, 오버레이를 숨긴 채로 고정하는 확장 프로그램입니다. YouTube와 치지직(chzzk.naver.com)을 지원합니다.

사용법

- 전체화면에서 오른쪽 위 잠금 버튼을 누르면 컨트롤이 숨겨집니다. 다시 누르면 풀립니다.
- 단축키 Alt+L (Mac은 Option+L) 로도 잠그고 풀 수 있습니다.
- 잠금 중에는 화면 오른쪽 위 모서리(핫존)에 마우스를 올리면 버튼이 흐리게 나타납니다.
- 잠금 중에도 키보드 조작(스페이스로 일시정지, 방향키로 넘기기)은 그대로 됩니다. 컨트롤 바는 나오지 않습니다.

옵션 (확장 프로그램 아이콘의 팝업)

- 전체화면을 나가면 잠금 해제 (기본 켜짐)
- 잠금 중 영상 클릭 막기 (기본 꺼짐)

개인정보: 사용자 데이터를 수집하지 않습니다. 확장 프로그램은 자체 네트워크 요청을 하지 않습니다. 설정 두 개는 chrome.storage.sync 에 저장하므로 Chrome 동기화가 켜져 있으면 Chrome 이 사용자의 Google 계정으로 동기화할 수 있습니다. 그 밖의 데이터는 기기 밖으로 나가지 않습니다.

### 카테고리 제안

도구

### 단일 목적

지원하는 영상 사이트의 전체화면에서 플레이어 컨트롤을 숨긴 채 고정한다.

### 권한 사유

- `storage`: 두 가지 옵션 설정을 저장한다.
- `https://www.youtube.com/*`, `https://chzzk.naver.com/*` 호스트 접근: 잠금 버튼을 넣고 플레이어 컨트롤을 숨기는 CSS를 주입한다.

### 데이터 사용 답변

사용자 데이터를 수집하지 않는다. 이 확장 프로그램은 자체 네트워크 요청을 하지 않는다. 설정 두 개는 `chrome.storage.sync` 에 저장하므로 Chrome 동기화가 켜져 있으면 Chrome 이 사용자의 Google 계정으로 동기화할 수 있다. 그 밖의 데이터는 기기 밖으로 나가지 않는다.

### 스크린샷

1. `store/screenshot-1.png` 잠금 전
2. `store/screenshot-2.png` 잠금 후

스크린샷 영상: Big Buck Bunny © Blender Foundation, CC BY 3.0 (https://peach.blender.org).

## English

### Name

Video Lock

### Short description (105 characters, limit 132)

The store reads the short description from `_locales/*/messages.json` (`extDescription`), so edit it there.

Keep video player controls hidden in fullscreen on YouTube and Chzzk. One click or Alt+L locks them away.

### Detailed description

Video Lock keeps the top bar, bottom bar, gradients, and overlays of a fullscreen video hidden. It supports YouTube and Chzzk (chzzk.naver.com).

How to use

- In fullscreen, click the lock button at the top right. The controls hide. Click again to unlock.
- Press Alt+L (Option+L on Mac) to lock and unlock.
- While locked, move the mouse to the top-right corner (the hot zone) and the button appears faintly.
- Keyboard control still works while locked (Space to pause, arrow keys to seek). The control bar stays hidden.

Options (in the popup of the extension icon)

- Unlock when leaving fullscreen (on by default)
- Block video clicks while locked (off by default)

Privacy: the extension collects no user data. It makes no network requests of its own. The two settings are stored with `chrome.storage.sync`, so Chrome may sync them to your Google account when Chrome sync is on. No other data leaves the device.

### Category suggestion

Tools

### Single purpose

Hide and keep hidden the player controls in fullscreen on the supported video sites.

### Permission justifications

- `storage`: saves the two options.
- Host access to `https://www.youtube.com/*` and `https://chzzk.naver.com/*`: injects the lock button and the CSS that hides the player controls.

### Data usage answer

The extension collects no user data. It makes no network requests of its own. The two settings are stored with `chrome.storage.sync`, so Chrome may sync them to your Google account when Chrome sync is on. No other data leaves the device.

### Screenshots

1. `store/screenshot-1.png` unlocked
2. `store/screenshot-2.png` locked

Screenshot video: Big Buck Bunny © Blender Foundation, CC BY 3.0 (https://peach.blender.org).
