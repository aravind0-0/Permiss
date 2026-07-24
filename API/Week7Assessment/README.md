# API Automation Framework Documentation

## Overview

This project is a Java-based API test automation framework built with Gradle, JUnit 5, Rest Assured, and Allure. It is designed to test a BookStore API by sending HTTP requests, validating responses, and reporting results in a structured way.

The framework follows a modular architecture that separates:

- test scenarios
- API client logic
- request/response models
- reusable builders and utilities
- endpoint and configuration management

This makes the suite easier to maintain, extend, and debug as new API tests are added.

---

## Architecture Summary

The API project uses a layered structure:

1. Test classes define the business scenarios.
2. Client classes contain the API request logic.
3. Spec builder classes define reusable request and response specifications.
4. Builders and response classes model the payloads and expected outputs.
5. Configuration classes load environment and secret values.
6. Endpoints centralize the API route definitions.

This keeps the tests focused on behavior while the supporting code handles the transport and validation logic.

---

## Project Structure

```text
API/Week7Assessment/
├── src/
│   ├── main/
│   │   └── java/
│   │       └── ust/sdet/Main.java
│   └── test/
│       ├── java/ust/sdet/
│       │   ├── bdd/
│       │   ├── Builders/
│       │   ├── clients/
│       │   ├── Config/
│       │   ├── endpoints/
│       │   ├── Response/
│       │   ├── SpecBuilder/
│       │   ├── tests/
│       │   └── Util/
│       └── resources/
│           ├── allure.properties
│           ├── categories.json
│           ├── environment.properties
│           └── schemas/json/Booklist.json
├── build.gradle.kts
├── settings.gradle.kts
└── gradlew
```

---

## Main Folders and Their Purpose

### 1. src/main/java

This folder contains the main application code.

Key file:
- [src/main/java/ust/sdet/Main.java](src/main/java/ust/sdet/Main.java)

Purpose:
- A simple starter Java class for the module
- Not part of the API test logic itself

### 2. src/test/java/ust/sdet/tests

This folder contains the automated test cases.

Key file:
- [src/test/java/ust/sdet/tests/MainTest.java](src/test/java/ust/sdet/tests/MainTest.java)

Purpose:
- Defines the end-to-end API scenarios
- Contains tests for:
  - creating a user
  - generating a token
  - retrieving the book list

### 3. src/test/java/ust/sdet/clients

This folder holds the API client classes that execute HTTP requests.

Key files:
- [src/test/java/ust/sdet/clients/CreateUserClient.java](src/test/java/ust/sdet/clients/CreateUserClient.java)
- [src/test/java/ust/sdet/clients/GenerateTokenClient.java](src/test/java/ust/sdet/clients/GenerateTokenClient.java)
- [src/test/java/ust/sdet/clients/RetrieveBooksClient.java](src/test/java/ust/sdet/clients/RetrieveBooksClient.java)

Purpose:
- Encapsulates API calls using Rest Assured
- Keeps HTTP logic separate from the test cases
- Responsible for sending requests and extracting responses

### 4. src/test/java/ust/sdet/Config

This folder contains configuration and environment management classes.

Key files:
- [src/test/java/ust/sdet/Config/Config.java](src/test/java/ust/sdet/Config/Config.java)
- [src/test/java/ust/sdet/Config/EnvironmentReader.java](src/test/java/ust/sdet/Config/EnvironmentReader.java)
- [src/test/java/ust/sdet/Config/Secrets.java](src/test/java/ust/sdet/Config/Secrets.java)

Purpose:
- Reads base URLs and environment values
- Supports secret and credential handling
- Keeps environment-specific logic centralized

### 5. src/test/java/ust/sdet/endpoints

This folder stores endpoint definitions.

Key file:
- [src/test/java/ust/sdet/endpoints/Endpoints.java](src/test/java/ust/sdet/endpoints/Endpoints.java)

Purpose:
- Centralizes API path values such as:
  - create user
  - generate token
  - retrieve books list

### 6. src/test/java/ust/sdet/SpecBuilder

This folder defines reusable request and response specifications.

Key files:
- [src/test/java/ust/sdet/SpecBuilder/HeadersSpec.java](src/test/java/ust/sdet/SpecBuilder/HeadersSpec.java)
- [src/test/java/ust/sdet/SpecBuilder/AssertionSpec.java](src/test/java/ust/sdet/SpecBuilder/AssertionSpec.java)

Purpose:
- Sets common headers and base URI values
- Defines expected status code assertions
- Reduces duplication across API clients

### 7. src/test/java/ust/sdet/Builders

This folder contains builder classes used to construct request payloads.

Key files:
- [src/test/java/ust/sdet/Builders/User.java](src/test/java/ust/sdet/Builders/User.java)
- [src/test/java/ust/sdet/Builders/UserSeeder.java](src/test/java/ust/sdet/Builders/UserSeeder.java)

Purpose:
- Builds request bodies using Lombok and builder patterns
- Keeps payload creation readable and reusable

### 8. src/test/java/ust/sdet/Response

This folder contains response model classes.

Key files:
- [src/test/java/ust/sdet/Response/CreateUserResponse.java](src/test/java/ust/sdet/Response/CreateUserResponse.java)
- [src/test/java/ust/sdet/Response/TokenResponse.java](src/test/java/ust/sdet/Response/TokenResponse.java)
- [src/test/java/ust/sdet/Response/BookResponse.java](src/test/java/ust/sdet/Response/BookResponse.java)

Purpose:
- Maps JSON API responses into Java objects
- Makes assertions and data extraction easier

### 9. src/test/java/ust/sdet/Util

This folder contains utility helpers.

Key file:
- [src/test/java/ust/sdet/Util/CreateAUser.java](src/test/java/ust/sdet/Util/CreateAUser.java)

Purpose:
- Creates user payloads for the tests
- Keeps test data preparation separate from the API request logic

### 10. src/test/resources

This folder contains external resources used by the tests.

Key files:
- [src/test/resources/allure.properties](src/test/resources/allure.properties)
- [src/test/resources/categories.json](src/test/resources/categories.json)
- [src/test/resources/environment.properties](src/test/resources/environment.properties)
- [src/test/resources/schemas/json/Booklist.json](src/test/resources/schemas/json/Booklist.json)

Purpose:
- Stores Allure and test environment configuration
- Contains JSON schema validation files for API responses

---

## Design Patterns Used

### 1. Page-less API Client Pattern

The framework uses dedicated client classes for each API action rather than embedding all requests directly into tests.

This improves:
- readability
- reuse
- separation of concerns

### 2. Builder Pattern

Request bodies are built using builder classes in [src/test/java/ust/sdet/Builders](src/test/java/ust/sdet/Builders).

### 3. Spec Builder Pattern

Reusable request and response specifications are created in [src/test/java/ust/sdet/SpecBuilder](src/test/java/ust/sdet/SpecBuilder).

### 4. Configuration Abstraction

Environment values are read through dedicated configuration classes to avoid hardcoding URLs and secrets in test code.

---

## Test Flow

A typical test follows this pattern:

1. The test class prepares the test data.
2. A client class sends the API request.
3. A request specification sets the base URL, headers, and content type.
4. Assertions validate the status code and response structure.
5. The response is mapped to a Java model class.
6. Allure reports the result and steps.

For example, the test in [src/test/java/ust/sdet/tests/MainTest.java](src/test/java/ust/sdet/tests/MainTest.java) performs the following:

- creates a user
- generates an authentication token
- retrieves the book list

---

## Dependencies and Tools

The project uses the following major tools and libraries:

- Gradle for build and test execution
- JUnit 5 for test execution
- Rest Assured for API requests
- Allure for reporting
- Lombok for cleaner Java model classes
- Dotenv for environment variable loading
- JSON Schema Validator for response validation

These dependencies are defined in [build.gradle.kts](build.gradle.kts).

---

## How to Run the Tests

From the project root, run:

```bash
./gradlew test
```

To run the specific test task configured in the build file:

```bash
./gradlew BookStorePOM
```

---

## Summary

The API framework is a clean, structured Java automation solution built around:

- reusable API clients
- centralized endpoints
- request and response specification builders
- data and environment management
- rich reporting with Allure

This architecture makes the test suite straightforward to expand and maintain as new API scenarios are introduced.
