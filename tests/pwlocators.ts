/*
  DOM







Locator - Identifies the element on the page.
DOM - Document Object Model
DOM is an API interface provided by the browser.

1) page.getByAltText() to locate an element, usually an image, by its text alternative.
2) page.getByText() to locate by text content.
3) page.getByRole() to locate by explicit and implicit accessibility attributes.
4) page.getByLabel() to locate a form control by its associated label's text.
5) page.getByPlaceholder() to locate an input by placeholder.

6) page.getByTitle() to locate an element by its title attribute.
7) page.getByTestId() to locate an element based on its data-testid attribute
   (the rest of this line is cut off in the image).

   */

import { test, expect } from "@playwright/test"

test("Verify Playwright Locators", async ({ page }) => {

})