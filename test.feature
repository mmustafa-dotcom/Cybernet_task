Feature: Login Feature

  Scenario: Successful login
    Given I am on the Login page
    When enter username FIN
    Then Enter the mobile number
    Then Click the login button

  Scenario: Unsuccessful login
    Given I am on the Login page
    When enter username FIN
    Then Enter the invalid mobile number
    Then Click the login button
