import re
from playwright.sync_api import Page, expect
import pytest

def test_custom_system_prompt(page: Page):
    # Start the dev server
    # This is handled by the test runner

    # Navigate to the application
    page.goto("http://localhost:5173")

    # Open the settings modal
    page.click("button:has-text('Settings')")

    # Set a custom system prompt
    custom_prompt = "You are a helpful assistant."
    page.fill("textarea", custom_prompt)

    # Save the prompt
    page.click("button:has-text('Save')")

    # Verify the prompt is saved to localStorage
    local_storage_prompt = page.evaluate("localStorage.getItem('customSystemPrompt')")
    assert local_storage_prompt == custom_prompt

    # Reload the page
    page.reload()

    # Verify the prompt is loaded from localStorage
    # Re-open the settings modal to check the value
    page.click("button:has-text('Settings')")
    expect(page.locator("textarea")).to_have_value(custom_prompt)
    page.click("button:has-text('Close')")

    # Mock the AI API call to check if the custom prompt is used
    page.route(
        "https://api.puter.com/v1/chat/completions",
        lambda route: route.fulfill(
            status=200,
            json={
                "choices": [
                    {
                        "message": {
                            "content": "1. First idea\n2. Second idea\n3. Third idea"
                        }
                    }
                ]
            },
        ),
    )


    # Assert that the mocked API was called with the correct custom prompt
    # by triggering an AI call inside a request expectation block.
    with page.expect_request("https://api.puter.com/v1/chat/completions") as request_info:
        page.fill("input[type='text']", "Test prompt")
        page.click("button:has-text('Generate Node')")

    request = request_info.value
    body = request.post_data_json

    system_message = next((msg for msg in body["messages"] if msg["role"] == "system"), None)

    assert system_message is not None
    assert system_message["content"] == custom_prompt
