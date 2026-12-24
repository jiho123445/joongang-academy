import { Page } from '@playwright/test';

/**
 * 첫 화면 팝업을 모두 닫는다.
 *  - 개강 안내 팝업(#notice-popup-card): Firestore 설정이 도착한 뒤 비동기로 뜬다.
 *  - 겨울방학 특강 팝업(#winter-popup-card): 함께 뜨거나, 개강 안내 팝업을 닫은 뒤 이어서 뜬다.
 * 홈페이지 소스는 수정하지 않고 테스트에서만 처리한다.
 */
export async function closeOpeningPopupIfVisible(page: Page) {
  const notice = page.locator('#notice-popup-card');
  const winter = page.locator('#winter-popup-card');

  // 처음에는 최대 5초, 하나를 닫은 뒤에는 이어서 뜨는 팝업을 2초간 더 기다린다.
  let waitMs = 5000;
  for (let i = 0; i < 6; i++) {
    try {
      await notice.or(winter).first().waitFor({ state: 'visible', timeout: waitMs });
    } catch {
      return; // 더 뜨는 팝업이 없음
    }
    waitMs = 2000;

    const closeButton = (await notice.isVisible())
      ? page.locator('#notice-popup-close-x, #notice-popup-close-btn').first()
      : winter.getByRole('button', { name: '겨울방학 특강 팝업 닫기' });
    // 화면이 바뀌는 사이 버튼이 사라졌으면 다음 차례에 다시 확인한다.
    await closeButton.click({ timeout: 2000 }).catch(() => {});
  }
}
