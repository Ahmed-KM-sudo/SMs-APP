from playwright.sync_api import sync_playwright, expect

def run_verification(playwright):
    """
    Navigates to the frontend dev server's dashboard page and takes a screenshot.
    """
    browser = playwright.chromium.launch()
    page = browser.new_page()

    try:
        # Navigate to the running frontend application's dashboard
        page.goto("http://localhost:5173/dashboard")

        # Wait for the heading to be visible to ensure the page has loaded
        expect(page.get_by_role("heading", name="Dashboard")).to_be_visible(timeout=10000)

        # Wait for a stat card to appear to ensure data has loaded (or tried to)
        # We'll check for the "Total Campaigns" card
        expect(page.get_by_text("Total Campaigns")).to_be_visible(timeout=10000)

        # Take a screenshot
        page.screenshot(path="jules-scratch/verification/dashboard_after_fix.png")

        print("Screenshot of the dashboard taken successfully.")

    except Exception as e:
        print(f"An error occurred: {e}")
        # Take a screenshot anyway for debugging
        page.screenshot(path="jules-scratch/verification/error_screenshot.png")

    finally:
        browser.close()

if __name__ == "__main__":
    with sync_playwright() as playwright:
        run_verification(playwright)