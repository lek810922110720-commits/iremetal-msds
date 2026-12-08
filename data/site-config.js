/*
 * 이레금속 MSDS — 사이트 설정
 * ------------------------------------------------------------
 * siteUrl : QR코드에 넣을 "공식 주소"입니다.
 *   - 비워 두면("") qr.html을 연 주소를 기준으로 자동 계산합니다.
 *     예) https://계정이름.github.io/iremetal-msds/qr.html 에서 열면
 *         → https://계정이름.github.io/iremetal-msds/
 *   - GitHub Pages에 올린 뒤 실제 주소를 아래에 적어 두면,
 *     PC에서 파일로 열거나 다른 주소에서 열어도 항상 같은 QR이 만들어집니다.
 *   - 반드시 / 로 끝나게 적으세요.
 *
 * 비밀번호·API 키는 이 프로젝트에 필요하지 않으며, 이 파일에 적지 마세요.
 * (이 파일은 공개 저장소에 그대로 올라갑니다.)
 */
window.MSDS_CONFIG = {
  siteUrl: "",            // 예: "https://iremetal.github.io/iremetal-msds/"
  qrLinkMode: "card"      // "card" = #water (제품 카드로 이동) / "viewer" = #view-water (원본 MSDS 바로 열기)
};
