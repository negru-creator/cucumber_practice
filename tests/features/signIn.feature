Feature: Gitea Sign In

  Background:
    Given User navigates to the Gitea sign in page


  Scenario Outline: Sign in with valid credentials
    When User signs in with login "<login>" and password "<password>"
    Then User should be signed in successfully and redirected to the dashboard

    Examples:
      | login               | password       |
      | test                | bquest1bquest1 |
      | negru@qamadness.com | bquest1bquest1 |


  Scenario Outline: Sign in with invalid credentials
    When User signs in with login "<login>" and password "<password>"
    Then Incorrect credentials error should be visible
    And User should remain on the Sign In page

    Examples:
      | login                    | password        |
      | invalidUser              | bquest1bquest1  |
      | invalidEmail@invalid.com | bquest1bquest1  |
      | test                     | invalidPassword |


  Scenario Outline: Sign in with empty fields
    When User signs in with login "<login>" and password "<password>"
    Then "<field>" field should show required field validation
    And User should remain on the Sign In page

    Examples:
      | login | password       | field    |
      |       | bquest1bquest1 | Username |
      | test  |                | Password |


  Scenario: Click on Forgot password link
    When User clicks on "Forgot password?" link
    Then User should be redirected to the Forgot Password page

  Scenario: Click on Sign In with OpenID button
    When User clicks on "Sign In with OpenID" button
    Then User should be redirected to the OpenID Login page