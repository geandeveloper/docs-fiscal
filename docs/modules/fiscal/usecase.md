---
title: 🧭 Use Case
sidebar_position: 3
---

This diagram shows the lifecycle of a UseCase, from start to completion, including validation, execution, event publishing, and telemetry.

---

## Use Case Lifecycle Diagram


```mermaid
sequenceDiagram
    participant Client as Client/API
    participant UseCase as CreateOrderUseCase
    participant Tracker as TelemetryTracker
    participant EventBus as EventBus

    Client->>UseCase: start(CreateOrderRequest)
    UseCase->>Tracker: begin telemetry
    UseCase->>UseCase: validate request
    alt validation failed
        UseCase->>Client: return invalid result
    else validation passed
        UseCase->>UseCase: execute business logic
        UseCase->>EventBus: publish OrderCreated event
        UseCase->>Client: return success result
    end
```

---

## 📝 Explanation of the Lifecycle

1. The **Client** (API, service, or integration) calls `start()` on the `CreateOrderUseCase`.
2. The **TelemetryTracker** begins logging the operation.
3. The Use Case **validates the request**:

   * If validation fails, the Use Case immediately returns a **validation failure** (`UseCaseResult.invalid`) to the client.
4. If validation passes, the Use Case **executes the business logic** to create the order.
5. Any events generated during execution are automatically **published via the EventBus** (`OrderCreated` event).
6. The Use Case returns the **result** to the client:

   * `success` → order created successfully
   * `invalid` → request data failed validation
   * `error` → unexpected exception occurred

---

This structure ensures:

* ✅ Consistent **validation**
* ✅ Built-in **telemetry** for observability
* ✅ Automatic **event publishing**
* ✅ Predictable **result handling**

