Feature: Add organization feature

    Feature Description
Background:
    Given User is signed in
    And User navigates to the 'New Organization' page

  Scenario Outline: Add a new organization with different visibility options
    When User fills in the organization name '<org_name>'
    And User selects '<visibility>' visibility option
    And User sets 'Repository admin' permission to '<permission_state>'
    And User clicks on 'Create Organization' button to create the organization
    Then User should be redirected to the organization '<org_name>' dashboard

    Examples:
      | org_name    | visibility | permission_state |
      | Org-Public  | Public     | checked          |
      | Org-Limited | Limited    | unchecked        |
      | Org-Private | Private    | checked          |