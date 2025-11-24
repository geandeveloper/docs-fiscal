---
title: 🔗 Integration
sidebar_position: 6
---

The **IntegrationService** acts as a bridge between **internal domain models** (Customer, Service, Order, Contract) and **external systems** (CRM and SGS APIs).
It handles **data synchronization**, **error handling**, and **optional results** for safe integration.

---

### Integration Lifecycle Diagram

```mermaid
sequenceDiagram
    participant UseCase as UseCase
    participant Integration as IntegrationService
    participant CRM as CRMIntegrationApi
    participant SGS as SGSIntegrationApi
    participant Domain as Domain Model (Customer, Service, Order, Contract)

    UseCase->>Integration: syncCustomer(customer, accountManager)
    Integration->>SGS: createCompany(CompanySGSRequest)
    SGS-->>Integration: companyCreated
    Integration->>Domain: update customer with integration ID
    Integration-->>UseCase: return Optional<Customer>

    UseCase->>Integration: syncService(service)
    Integration->>SGS: createProduct(ProductSGSRequest)
    SGS-->>Integration: productId
    Integration->>Domain: update service with integration ID
    Integration-->>UseCase: return Optional<Service>

    UseCase->>Integration: sendOrder(order)
    Integration->>SGS: createOrder(OrderSGSRequest)
    SGS-->>Integration: orderId
    Integration-->>UseCase: return Optional<String>

    UseCase->>Integration: syncContract(contract)
    Integration->>SGS: updateContract(OrderSGSRequest)
    SGS-->>Integration: contractId
    Integration-->>UseCase: return Optional<String>
```

---

## 📝 Explanation of the Lifecycle

1. A **UseCase** calls a method on the **IntegrationService** to synchronize a domain object (Customer, Service, Order, Contract).
2. The **IntegrationService** constructs an API request (e.g., `CompanySGSRequest`, `ProductSGSRequest`) from the domain object.
3. The service calls the external API (`SGSIntegrationApi` or `CRMIntegrationApi`).
4. If the API call succeeds, the **domain object is updated** with the integration ID or synced state.
5. If the API call fails or returns `null`, the service returns `Optional.empty()` to the caller.
6. The **UseCase** receives an **Optional result** and decides how to proceed (e.g., retry, log, or fail).
7. All integration methods handle **exceptions internally** to avoid breaking the UseCase flow.

---

## ⚡ Key Points

* ✅ **IntegrationService** abstracts external API communication from domain logic.
* ✅ **Optional results** ensure safe handling of failures.
* ✅ Domain objects are updated **only when the external system confirms success**.
* ✅ Supports multiple integration types: **Customer, Service, Order, Contract, Account Manager**.
* ✅ Enables **decoupled, testable, and observable integration logic**.
