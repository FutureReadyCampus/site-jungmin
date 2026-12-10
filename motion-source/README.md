# 홍정민 개인 사이트 20초 모션

퓨레캠 C 영상의 편집 가능한 소스를 개인 사이트용으로 다시 렌더링했습니다. FRC 로고와 회사명은 사용하지 않습니다. 데스크톱 1920×1080, 모바일 1080×1350 별도 구도, 각각 20초·30fps·600프레임입니다. 실습 장면은 가상의 시연 예시입니다.

필요 도구: Node.js, puppeteer-core, Chrome/Chromium, FFmpeg. `npm install --no-save puppeteer-core` 후 `PUPPETEER_MODULE` 또는 `CHROME_PATH` 환경변수로 기존 설치 경로를 지정할 수 있습니다.

```sh
node motion-source/render.cjs
node motion-source/render.cjs --mobile
ffmpeg -framerate 30 -i motion-source/desktop-frames/%04d.jpg -c:v libx264 -crf 19 -pix_fmt yuv420p -movflags +faststart -an assets/motion/jungmin-desktop.mp4
ffmpeg -framerate 30 -i motion-source/mobile-frames/%04d.jpg -c:v libx264 -crf 19 -pix_fmt yuv420p -movflags +faststart -an assets/motion/jungmin-mobile.mp4
```

소스 수정 후 재렌더할 때는 각 프레임 디렉터리를 지워야 합니다. 공개 영상은 `assets/motion/`에 있습니다.
