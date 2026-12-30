// Import test and expect from our fixtures file
import { test, expect } from '../../fixtures/test-fixtures';

// For THIS demo file only: always keep screenshot, trace, and video.
// The rest of the suite uses retain-on-failure from the config.
test.use({
  screenshot: 'on',
  trace: 'on',
  video: 'on',
});

// Demo: intentional failure to show screenshot/trace/video capture.
// test.fail() marks it as EXPECTED to fail, so the suite stays green
// and CI never goes red because of this demo.
test('intentional failure to capture screenshot trace video', async ({ page }) => {
  // Mark this test as expected to fail (demo of failure artifacts)
  test.fail();
  // Open the ParaBank home page
  await page.goto('index.htm');
  // Assert a heading that does not exist - this will fail as expected
  await expect(page.getByRole('heading', { name: 'This Does Not Exist' })).toBeVisible();
});