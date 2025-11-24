---
title: 🛢️ Database
sidebar_position: 4
---

This diagram illustrates the lifecycle of a **Store** and **RepositoryScope** when persisting or updating aggregates.
It includes **opening a repository scope, performing operations, and committing transactions**.

---

## Store & Repository Lifecycle Diagram

```mermaid
sequenceDiagram
    participant UseCase as UseCase
    participant Store as Store
    participant Scope as RepositoryScope
    participant DB as Database

    UseCase->>Store: open(AggregateClass, action)
    Store->>Scope: create RepositoryScope
    Scope->>Scope: perform operations (add, update, getById)
    Scope->>DB: save/merge entities
    Scope->>Store: close scope (commit transaction)
    Store->>UseCase: return result
```

---

## 📝 Explanation of the Lifecycle

1. The **UseCase** calls `Store.open()` with the aggregate class and an action to execute.
2. The **Store** creates a **RepositoryScope**, providing a **repository** and **EntityManager** for the operation.
3. Within the **RepositoryScope**, you can perform **aggregate operations**:

   * `add()` → persist a new aggregate
   * `update()` → merge changes to an existing aggregate
   * `getById()` → retrieve an aggregate by its UUID
   * `repository()` → access a custom repository if needed
4. The **RepositoryScope** interacts with the **database** through JPA repositories.
5. When the action completes, the **RepositoryScope** is closed, committing the transaction.
6. The **Store** returns the result to the **UseCase**, completing the operation.

---

## ⚡ Key Points

* ✅ **Store** centralizes persistence logic for all aggregates
* ✅ **RepositoryScope** ensures transactional consistency
* ✅ Supports both **function** (returning a result) and **consumer** (void) operations
* ✅ Provides a **clean abstraction** over Spring Data JPA repositories
