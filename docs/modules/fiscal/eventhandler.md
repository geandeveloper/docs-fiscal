---
title: ⚙️ Event Handler
sidebar_position: 6
---

The **Event** system allows **domain events** to be emitted during UseCase execution and handled asynchronously by **EventHandlers**.
This ensures decoupled, observable, and traceable event processing across the system.

---

### Event Lifecycle Diagram

```mermaid
sequenceDiagram
    participant UseCase as UseCase
    participant EventStream as EventStream
    participant EventBus as EventBus
    participant Handler as EventHandler

    UseCase->>EventStream: register(domain events)
    EventStream->>EventBus: publish(stream)
    EventBus->>Handler: find handler for each event
    EventBus->>Handler: execute handler asynchronously
    Handler->>Handler: process event
```

---

## 📝 Explanation of the Lifecycle

1. During **UseCase execution**, **domain events** (instances of `Event`) are created.
2. Each event is **registered in an EventStream** using `eventStream.register(event)`.
3. After the UseCase completes, the **EventBus** publishes all events from the stream.
4. The **EventBus** retrieves all beans implementing **EventHandler** and matches them to the event type.
5. Events are processed **asynchronously** (using virtual threads) with a small delay between events.
6. The corresponding **EventHandler** executes the `handle()` method, performing any domain-specific actions.
7. Events carry **correlationId** and **causationId** for telemetry and traceability.

---

## ⚡ Key Points

* ✅ **EventStream** collects all events generated during a UseCase.
* ✅ **EventBus** publishes events asynchronously to decouple processing.
* ✅ **EventHandler** provides a single place to react to a specific event.
* ✅ Events are **traceable** with `correlationId` and `causationId`.
* ✅ System is **resilient**: failed handlers do not block UseCase execution.

