Feature: Gitea Registration

  Background:
    Given User navigates to the Gitea registration page

  Scenario: Successful registration
    When User registers with unique credentials
    Then User should see the username in the nav bar

  Scenario Outline: Registration validation for empty or invalid fields
    When User registers with username "<user>", email "<email>", password "<pass>" and confirm "<confirm>"
    Then "<field>" field should show "<error_type>" validation
    And User should remain on the Registration page

    Examples:
      | user | email          | pass   | confirm | field            | error_type |
      |      | valid@test.com | 123456 | 123456  | Username         | required   |
      | test |                | 123456 | 123456  | Email            | required   |
      | test | invalid-email  | 123456 | 123456  | Email            | invalid    |
      | test | valid@test.com |        | 123456  | Password         | required   |
      | test | valid@test.com | 123456 |         | Confirm Password | required   |

  Scenario: Registration with non-matching passwords
    When User registers with username "testuser", email "test@test.com", password "123456" and confirm "654321"
    Then Not matching passwords error should be visible
    And User should remain on the Registration page