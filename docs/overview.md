---
sidebar_position: 1
---

# 📘 Big Picture Overview

The **Fiscal API** is the core service responsible for orchestrating all fiscal operations within the Billing domain.
It receives requests from client systems, retrieves essential business and customer data through integration modules, and uses these modules to create and manage **fiscal orders, contracts, and company configuration**.

By abstracting external providers, the Fiscal API offers a unified and consistent interface, regardless of which underlying systems power the integrations.
Its main purpose is to centralize fiscal logic, ensure data consistency, and streamline communication across all connected systems.

---

# 🌐 Big Picture Architecture Diagram

```mermaid
flowchart LR

    Client -->|Requests| FiscalAPI[**Fiscal API**]

    FiscalAPI -->|Fetch Business/Customer Data| Integrations[**Integrations**]
    Integrations -->|Synchronized Data| FiscalAPI

    FiscalAPI -->|Create/Update Orders, Contracts, Company Setup| Integrations
    Integrations -->|Statuses & Confirmations| FiscalAPI

    FiscalAPI -->|Responses| Client
```
