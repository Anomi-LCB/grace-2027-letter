# 은혜의 편지 2027

[연하장 만들기](https://anomi-lcb.github.io/grace-2027-letter/send/) · [이야기 편지지 15편](https://anomi-lcb.github.io/grace-2027-letter/send/?collection=new)

한 해를 마무리하고 새해를 맞는 스물다섯 편의 연하장입니다. 그림과 애니메이션, 편지로 새해 인사를 전합니다.

1. 편지지를 고르고 미리보기에서 완성 편지와 애니메이션을 확인합니다.
2. 공동체와 받는 분을 정합니다. 받는 분 이름을 비우면 선택한 공동체의 인사말이 표시됩니다.
3. 보내는 분 이름과 직함은 처음에 비어 있습니다. 이름만 쓰면 이름 뒤에 ‘올림’이 붙고, 직함은 선택하거나 직접 입력할 수 있습니다. 이름을 비워 두면 서명 없이 보냅니다.
4. ‘카카오톡 공유하기’를 누르고 친구나 채팅방을 선택해 보냅니다. 문구와 링크만 복사할 수도 있습니다.

이름과 서명, 수정한 글은 공유 링크에 담깁니다. 링크를 가진 사람이 내용을 읽을 수 있으므로 전달할 대상을 확인해 주세요.

## 웹 구성

GitHub Pages에 정적 파일로 배포합니다. send/는 작성 화면이고 각 편지지에는 개별 미리보기 이미지가 연결되어 있습니다. 배포 주소를 바꿀 때는 letters.js의 BASE와 각 HTML의 Open Graph 주소를 함께 바꾸세요.

글꼴 라이선스는 [grace-OFL.txt](grace-OFL.txt), [ink-OFL.txt](ink-OFL.txt), [numeral-OFL.txt](numeral-OFL.txt)에서 확인할 수 있습니다.

QR 코드는 기기에서 생성합니다. 생성에 사용하는 [qrcode-generator 2.0.4](qr.js)의 MIT 라이선스는 해당 파일에 포함되어 있습니다.

## 카카오톡 공유 설정

카카오디벨로퍼스에서 이 서비스의 ‘JavaScript SDK 도메인’과 ‘제품 링크 관리 → 웹 도메인’에 https://anomi-lcb.github.io을 등록합니다. sharing.js의 javascriptKey에는 해당 앱의 공개 JavaScript 키만 사용합니다. 어드민 키, REST API 키, 클라이언트 시크릿은 포함하지 않습니다. 키가 없거나 배포 주소 밖에서 열면 기기 공유와 복사 기능을 사용합니다.

[카카오톡 공유 공식 문서](https://developers.kakao.com/docs/ko/kakaotalk-share/js-link) · [도메인 설정](https://developers.kakao.com/docs/ko/kakaotalk-share/faq)

## 수정한 연하장 보내기

기존 작성 화면에서 ‘문구와 링크 복사’를 누른 뒤 [기존 편지 불러오기](https://anomi-lcb.github.io/grace-2027-letter/send/?v=21&recover=1)에 붙여 넣으세요. 링크만 붙여 넣으면 따로 쓴 카톡 인사말은 제외됩니다. 수정한 본문과 장면, 이름과 서명은 유지됩니다.

직접 공유는 카카오톡 공통 링크 템플릿 140643을 사용합니다. 모바일과 PC 모두 /grace-2027-letter/ 뒤에 path 인자를 붙이며 표지, 제목, 인사말은 cover, title, note로 전달합니다. 템플릿을 변경할 때 두 기기의 이미지, 제목과 버튼이 모두 공통 링크를 쓰는지 확인하세요.

편집한 내용은 기기에서 압축해 주소의 #z= 부분에 담습니다. 기존 #e= 링크도 지원합니다. 압축은 암호화를 제공하지 않습니다. 글이 매우 길면 문구와 전체 링크를 복사해서 보낼 수 있습니다. [fflate 0.8.4](codec.js)의 MIT 라이선스는 파일에 포함되어 있습니다.
