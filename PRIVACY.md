# 개인정보 처리방침

Video Lock은 개인정보를 수집하지 않는다.

- 이름, 이메일, 시청 기록 등 개인 데이터를 수집하거나 저장하지 않는다.
- 설정 두 개(전체화면을 나가면 잠금 해제, 잠금 중 영상 클릭 막기)만 `chrome.storage.sync` 에 저장한다.
- 이 확장 프로그램은 자체 네트워크 요청을 하지 않는다. 설정 두 개는 `chrome.storage.sync` 에 저장하므로 Chrome 동기화가 켜져 있으면 Chrome 이 사용자의 Google 계정으로 동기화할 수 있다. 그 밖의 데이터는 기기 밖으로 나가지 않는다.
- `https://www.youtube.com/*` 와 `https://chzzk.naver.com/*` 에서만 실행한다.
- 문의는 GitHub 이슈로 한다: https://github.com/c10dev/video-mouse-lock/issues

# Privacy Policy

Video Lock collects no personal data.

- It does not collect or store personal data such as names, email addresses, or watch history.
- It stores only two settings (unlock when leaving fullscreen, block video clicks while locked) in `chrome.storage.sync`.
- It makes no network requests of its own. The two settings are stored with `chrome.storage.sync`, so Chrome may sync them to your Google account when Chrome sync is on. No other data leaves the device.
- It runs only on `https://www.youtube.com/*` and `https://chzzk.naver.com/*`.
- Contact us through GitHub issues: https://github.com/c10dev/video-mouse-lock/issues
