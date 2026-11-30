# features/login.feature
Feature: Login to HRM
  As an HR user
  I want to log in with my own account
  So that only people with a login can see employee data

  Background:
    Given I am on the HRM login page

  @smoke
  Scenario: Log in with a valid account
    When I log in with the trainer's account
    Then I see the Dashboard

  Scenario Outline: Login is refused with wrong or missing details
    When I log in as "<username>" with password "<password>"
    Then I see the message "<message>"

    Examples:
      | username    | password      | message             |
      | invaliduser | wrongpassword | Invalid credentials |
      |             | anything      | Required            |
      | someone     |               | Required            |
