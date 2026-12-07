Feature: Inventory Logic

  Background:
    Given I am logged in as a standard user

  Scenario: UC-1 Sorting Validation
    When I sort products by price from low to high
    Then all product prices should be sorted in ascending order

  Scenario Outline: UC-2 Cart State Logic
    When I add "<firstItem>" to the cart
    And I add "<secondItem>" to the cart
    Then the cart badge should show "2"
    When I remove "<firstItem>" from the inventory page
    Then the cart badge should show "1"

    Examples:
      | firstItem           | secondItem              |
      | Sauce Labs Backpack | Sauce Labs Bike Light   |
      | Sauce Labs Bolt T-Shirt | Sauce Labs Onesie   |