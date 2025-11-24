---
title: 🌐 Api
sidebar_position: 2
---


This diagram shows the lifecycle of an **API request**, from receiving a request to returning a response.
It includes **request handling, UseCase execution, event stream mapping, and HTTP response generation**.

---

## API Lifecycle Diagram

```mermaid
sequenceDiagram
    participant Client as Client (HTTP)
    participant Controller as OrderController
    participant UseCase as CreateOrderUseCase
    participant Stream as EventStream
    participant Response as StreamEntity

    Client->>Controller: POST /orders (CreateOrderRequest)
    Controller->>UseCase: start(request)
    UseCase->>UseCase: validate request
    alt validation failed
        UseCase->>Stream: collect validation events
        UseCase->>Controller: return UseCaseResult.invalid
        Controller->>Response: map to 400 Bad Request
    else execution success
        UseCase->>UseCase: execute business logic
        UseCase->>Stream: collect domain events
        UseCase->>Controller: return UseCaseResult.success
        Controller->>Response: map to 201 Created
    end
    alt unexpected error
        UseCase->>Stream: collect error event
        UseCase->>Controller: return UseCaseResult.error
        Controller->>Response: map to 500 Server Error
    end
    Response->>Client: HTTP Response (status, message, events, timestamp)
```

---

## 📝 Explanation of the Lifecycle

1. The **Client** sends an HTTP `POST` request to the API endpoint.
2. The **Controller** receives the request and calls the **UseCase**'s `start()` method.
3. The **UseCase** performs **validation**:

   * If invalid, a **validation failure** result is returned.
4. If valid, the **UseCase** executes **business logic** and collects **domain events** in an `EventStream`.
5. The **Controller** maps the `UseCaseResult` to an **HTTP response** using `StreamEntity`:

   * `success` → `201 Created`
   * `invalid` → `400 Bad Request`
   * `error` → `500 Internal Server Error`
6. The **Client** receives the response with **status, message, events, and timestamp**.

---

## ⚡ Key Points

* ✅ Controllers **delegate business logic** to UseCases
* ✅ `EventStream` contains **all events generated** during execution
* ✅ `StreamEntity` ensures **consistent HTTP responses**
* ✅ Lifecycle handles **success, validation failure, and unexpected errors**
