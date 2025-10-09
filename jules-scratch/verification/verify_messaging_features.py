import re
from playwright.sync_api import sync_playwright, Page, expect

def run(playwright):
    browser = playwright.chromium.launch(headless=True)
    context = browser.new_context()
    page = context.new_page()

    try:
        # 1. Go to the running frontend application.
        # Since we can't log in, we'll navigate directly to a protected page
        # to verify the layout and navigation links.
        print("Navigating to the dashboard page...")
        page.goto("http://localhost:5173/dashboard")

        # 2. Verify the new navigation links are present in the sidebar.
        print("Checking for new navigation links...")
        expect(page.get_by_role("link", name="Message Logs")).to_be_visible()
        expect(page.get_by_role("link", name="SMS Queue")).to_be_visible()
        print("Navigation links are visible.")
        page.screenshot(path="jules-scratch/verification/01_sidebar_with_new_links.png")
        print("Sidebar screenshot captured.")

        # 3. Navigate to the Message Logs page and take a screenshot.
        print("Navigating to Message Logs page...")
        page.get_by_role("link", name="Message Logs").click()
        expect(page.get_by_role("heading", name="Message Logs")).to_be_visible()
        # The table will show an error, which is expected without a backend.
        expect(page.get_by_text("Error loading messages.")).to_be_visible()
        page.screenshot(path="jules-scratch/verification/02_message_logs_page.png")
        print("Message Logs page screenshot captured.")

        # 4. Navigate to the SMS Queue page and take a screenshot.
        print("Navigating to SMS Queue page...")
        page.get_by_role("link", name="SMS Queue").click()
        expect(page.get_by_role("heading", name="SMS Queue")).to_be_visible()
        # The table will show an error, which is expected without a backend.
        expect(page.get_by_text("Error loading SMS queue.")).to_be_visible()
        page.screenshot(path="jules-scratch/verification/03_sms_queue_page.png")
        print("SMS Queue page screenshot captured.")

        # 5. Navigate to the Templates page to verify it loads.
        print("Navigating to Templates page...")
        page.get_by_role("link", name="Templates").click()
        expect(page.get_by_role("heading", name="Template Library")).to_be_visible()
        expect(page.get_by_text("Error loading templates.")).to_be_visible()
        page.screenshot(path="jules-scratch/verification/04_templates_page.png")
        print("Templates page screenshot captured.")

    except Exception as e:
        print(f"An error occurred: {e}")
        page.screenshot(path="jules-scratch/verification/error.png")

    finally:
        browser.close()

with sync_playwright() as playwright:
    run(playwright)