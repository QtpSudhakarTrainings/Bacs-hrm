# features/employee.feature
Feature: Employee management
  As an HR admin
  I want to add employees and find them again
  So that the employee list stays up to date

  Background:
    Given I am logged in to HRM

  @smoke
  Scenario: Add a new employee
    When I add an employee named "Asha"
    Then I see the message "Successfully Saved"
    And the Personal Details page shows the new employee

  Scenario: First and last name are mandatory
    When I save an empty Add Employee form
    Then I see 2 "Required" messages

  Scenario: Find the new employee by Employee Id
    Given I have added an employee named "Ravi"
    When I search the Employee List for that Employee Id
    Then the result shows "(1) Record Found"
