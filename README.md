
# ZINGAPAY
### Powering Every Journey.

ZingaPay is a digital payment and rewards platform designed to simplify financial transactions within Uganda's electric mobility ecosystem.

The platform aims to connect electric motorcycle riders, battery-swapping stations, charging operators, field agents, float providers, fleet operators and other ecosystem participants through a unified payment and incentive system.

By introducing a convenient digital payment experience alongside transaction-based bonuses, commissions and rewards, ZingaPay seeks to make electric mobility transactions more accessible, rewarding and efficient for everyone involved.

---

## 1. About ZingaPay

Electric mobility is transforming transportation in Uganda. With the growing adoption of electric motorcycles and battery-swapping infrastructure, there is an opportunity to introduce more convenient, transparent and rewarding payment solutions.

ZingaPay is being developed to address this opportunity.

Rather than functioning solely as a payment application, ZingaPay is envisioned as an interconnected financial ecosystem in which every eligible participant can benefit from transactions conducted through the platform.

Whether a rider is purchasing a fully charged battery, an agent is facilitating a transaction, or an operator is managing a network of battery-swapping stations, ZingaPay aims to provide a seamless experience.

## 2. Vision

To become a leading digital payment and rewards ecosystem powering electric mobility and related financial services across Uganda and Africa.

## 3. Mission

To simplify payments, empower ecosystem participants and create meaningful financial incentives through accessible, transparent and reliable digital technology.

## 4. Core Objectives

- Simplify payments for electric motorcycle riders.
- Introduce transaction-based rewards and cashback for eligible riders.
- Provide commissions and incentives to agents facilitating transactions.
- Support float providers and other eligible financial intermediaries.
- Enable transparent tracking of commissions, bonuses and transaction earnings.
- Integrate mobile payment services, initially exploring SALAMTEL.
- Build an ecosystem that can accommodate multiple electric mobility operators.
- Provide real-time transaction visibility and financial reporting.
- Create a scalable foundation for expansion into other payment and mobility services.

## 5. The ZingaPay Ecosystem

ZingaPay is designed to accommodate multiple participants, each with a defined role within the transaction lifecycle.

### 5.1 Motorcycle Riders
The primary users of the platform.

Expected capabilities:
- Register and manage their accounts.
- Make payments for battery swapping and related services.
- Receive eligible transaction bonuses and cashback.
- View transaction history and payment receipts.
- Track available rewards and wallet balances.
- Monitor their savings and accumulated benefits.

### 5.2 Field Agents
Agents facilitate transactions and support riders within the ecosystem.

Expected capabilities:
- Manage their agent accounts.
- Receive and manage assigned float.
- Facilitate rider payments.
- Earn transaction-based commissions.
- Monitor daily transactions and earnings.
- Track float balances and replenishments.

### 5.3 Float Providers
Float providers support the availability of transaction funds within the ecosystem.

Expected capabilities:
- Manage float allocations.
- Monitor float distribution.
- Receive eligible commissions or incentives.
- View settlement records and transaction reports.

### 5.4 Battery-Swapping Stations and Operators
Businesses providing battery-swapping and charging services.

Expected capabilities:
- Receive and verify payments.
- Track transactions originating from ZingaPay.
- Monitor transaction volumes.
- View settlement and reconciliation records.
- Access operational reports.

### 5.5 Platform Administrators
The central management team responsible for overseeing the ecosystem.

Expected capabilities:
- Manage users and participant categories.
- Configure reward and commission structures.
- Monitor transactions across the platform.
- Manage agent and float-provider relationships.
- Review financial reports.
- Manage system settings and integrations.
- Monitor suspicious transactions and operational activities.

### 5.6 Additional Ecosystem Participants
The architecture should allow other eligible participants to be introduced as the business model develops, including:
- Regional distributors.
- Area supervisors.
- Fleet managers.
- Strategic partners.
- Referral partners.
- Other approved transaction facilitators.

Their incentives and responsibilities will be configurable according to approved business arrangements.

---

## 6. Payment and Rewards Model

ZingaPay is designed around a transaction-based incentive model.

A typical transaction may involve:

1. A rider initiates a battery-swapping payment.
2. The payment is processed through the configured payment integration.
3. The transaction is verified.
4. The relevant battery-swapping operator receives the applicable payment or settlement entitlement.
5. The rider receives an eligible bonus or cashback.
6. The facilitating agent receives their applicable commission.
7. The float provider receives their applicable incentive, where applicable.
8. Other configured participants receive their eligible commissions.
9. The transaction and all associated allocations are recorded.
10. Participants can view their updated balances and transaction records.

**Important:** Rewards and commissions will be configurable. Not every transaction must generate incentives for every participant. The system should support transaction-specific rules, eligibility conditions, commission limits and approval workflows.

### Incentive Categories

- Rider cashback.
- Rider loyalty rewards.
- Agent transaction commissions.
- Float-provider incentives.
- Operator incentives.
- Referral rewards.
- Performance-based bonuses.
- Promotional rewards.

All financial allocations should be auditable and traceable to their originating transactions.

---

## 7. Payment Integration

### Initial Integration Focus: SALAMTEL

ZingaPay will initially explore SALAMTEL as a primary payment integration option.

The integration architecture should allow the platform to support additional payment providers in the future, subject to commercial agreements, technical documentation and API access.

Potential future integrations include:
- MTN Mobile Money.
- Airtel Money.
- Other supported mobile money services.
- Additional approved payment service providers.

The application should be designed with a modular payment architecture so that integrating another provider does not require rebuilding the entire payment system.

---

## 8. Application Modules

The planned platform consists of the following modules:

| Module | Purpose |
|---|---|
| Dashboard | Overview of activity and financial performance |
| Rider Management | Rider accounts and transaction activities |
| Agent Management | Agent registration and commission tracking |
| Float Management | Float allocation and monitoring |
| Payments | Transaction initiation and verification |
| Rewards Engine | Bonuses, cashback and incentives |
| Wallet Management | Participant balances and earnings |
| Operator Management | Battery station and operator accounts |
| Commission Management | Configurable commission structures |
| Transaction Management | Complete transaction records |
| Reports & Analytics | Financial and operational insights |
| Notifications | Transaction alerts and account updates |
| Administration | Platform configuration and system oversight |

---

## 9. User Experience and Interface Design

ZingaPay prioritizes simplicity, accessibility and efficiency.

The application is intended for users who may interact with the system throughout their working day, particularly motorcycle riders and field agents.

Design principles:

- Mobile-first interface design.
- Simple and intuitive navigation.
- Minimal steps when making payments.
- Clear transaction confirmations.
- Easily understandable financial information.
- Visible rewards and commission breakdowns.
- Responsive layouts across mobile, tablet and desktop devices.
- Consistent visual identity and accessible typography.

The interface should communicate trust, reliability and financial transparency.

---

## 10. Technology Stack

### Current Frontend Development
The initial implementation focuses on frontend development using:

- HTML5
- CSS3
- JavaScript

The current application simulates the expected workflows using sample data and frontend interactions.

### Planned Backend Development

The intended backend architecture may include:

- Laravel (PHP)
- MySQL
- RESTful APIs
- Secure authentication and authorization
- Role-based access control
- Payment provider integrations
- Transaction and commission processing
- Notification services
- Financial reporting and audit logging

The final backend architecture and integration approach will be established during implementation.

---

## 11. Development Status

**Current Phase: Frontend Prototype**

ZingaPay is initially being developed as a functional frontend prototype to establish the platform's user experience and business workflows before backend integration.

Current development priorities:

- Establish the application structure.
- Implement responsive user interfaces.
- Simulate the payment lifecycle.
- Demonstrate the rewards and commission allocation process.
- Develop participant dashboards.
- Simulate wallet and float management.
- Establish a consistent design system.

Future development priorities:

- Backend implementation.
- Database architecture.
- User authentication and authorization.
- SALAMTEL integration, subject to API availability and approval.
- Transaction verification and reconciliation.
- Real wallet and commission accounting.
- Production security and deployment.

### Prototype progress (as of Patch 9)

Built and clickable: sign-in with referral code, rider wallet and rewards, QR/station-code scan with battery IDs, Salamtel payment simulation, swap receipts, agent float and rider loading, float provider approvals, distributor and fleet-owner dashboards, payouts, station payments, admin rate configuration, pending/failed payment handling with retry, offline banner, notifications, and rider activity search, and admin transaction monitor (search, filters, suspicious flags, allocation view) with user management (add, role change, suspend or activate), reports with charts and CSV export, a printable station QR, daily station reconciliation, a real camera QR scanner, an installable app that opens offline, low-data mode, Luganda and Swahili, Find agent, and Help and support, plus (Patch 9) an accessibility pass, a code split into modules, 240 automated checks, a demo script and a sign-off pack. The full checklist of what remains, with the definition of done for each phase, is in `docs/ROADMAP.md`.

**Note:** Until backend and payment integrations are implemented and verified, all transactions, balances, commissions and rewards displayed in the prototype are illustrative and do not represent actual financial transactions.

---

## 12. Security and Financial Integrity

Security and financial accountability are fundamental to the platform.

The planned production implementation should incorporate:

- Secure authentication.
- Role-based permissions.
- Transaction reference tracking.
- Payment verification.
- Idempotent transaction processing.
- Auditable commission calculations.
- Secure wallet accounting.
- Fraud detection and transaction monitoring.
- Data protection and privacy controls.
- Secure integration credential management.

Financial balances and incentives must be calculated and validated by the backend rather than trusted to frontend calculations.

---

## 13. Project Structure

The frontend project is organized to support modular development and future backend integration.

Suggested structure:

```text
ZINGAPAY/
│
├── index.html
├── README.md
│
├── assets/
│   ├── images/
│   ├── icons/
│   └── fonts/
│
├── css/
│   ├── style.css
│   ├── responsive.css
│   └── components.css
│
├── js/
│   ├── app.js
│   ├── navigation.js
│   ├── payments.js
│   ├── rewards.js
│   ├── wallets.js
│   └── dashboard.js
│
└── docs/
    ├── PROJECT_OVERVIEW.md
    ├── BUSINESS_LOGIC.md
    ├── DEVELOPMENT_LOG.md
    └── INTEGRATION_NOTES.md
```

The actual directory structure may evolve as development progresses.

**Current actual structure (Patch 9):** the code is split into the modules below. They are classic scripts that share one scope and load in the order listed in `index.html`, so do not reorder them.

```text
index.html                  shell, loads the files below in order
manifest.webmanifest, sw.js installable app and offline shell (bump VERSION in sw.js every patch)
css/   style.css            tokens, reset, layout, header, cards
       components.css       buttons, forms, tab bar, sheets, pay flow, auth, scanner, help
       responsive.css       desktop phone frame, print, small phones, reduced motion, high contrast
js/    i18n.js              Luganda and Swahili text
       core.js              icons, party colours, stations, nav, role labels
       prefs.js             device settings, language tr()/tf(), low-data mode
       state.js             demo state in localStorage
       rewards.js           tiers, split() commission engine, demo seed data
       ui.js                toast, rows, headers, tiles
       wallets.js           earnings, payouts, float requests
       activity.js          offline banner, notifications, rider activity
       admin.js             monitor, flags, users, audit log
       qr.js                station QR encoder
       reports.js           reports, charts, CSV, reconciliation
       dashboard.js         dashboards for every role
       navigation.js        profile, render loop, action router
       support.js           Find agent, Help and support
       scanner.js           camera QR scanner
       pwa.js               install prompt, service worker registration
       auth.js              sign-in
       payments.js          pay sheet, Salamtel states, settlement, receipts
       a11y.js              focus, dialog and screen-reader support
       app.js               start-up
assets/icons/  vendor/jsQR.min.js
tests/                      automated checks (cd tests && npm install && npm test)
docs/                       ROADMAP, DEVELOPMENT_LOG, DEMO_SCRIPT, DEVICE_TEST_CHECKLIST, SIGNOFF, ACCESSIBILITY
```

The files are intentionally small classic scripts, not ES modules, so the app still opens by double-click and works with the simple service worker. When the Laravel back end arrives, `split()` in `js/rewards.js` is the function to port.

---

## 14. Development Principles

All development should follow these principles:

1. Build modular, maintainable and reusable components.
2. Prioritize mobile usability.
3. Maintain consistent design standards.
4. Avoid duplicating business logic.
5. Keep payment providers modular.
6. Maintain clear documentation.
7. Preserve existing working functionality when introducing updates.
8. Document every significant change.
9. Ensure all financial processes are auditable.
10. Design for scalability and future integrations.

---

## 15. Project Documentation and Continuity

ZingaPay is intended to be developed progressively across multiple development sessions and potentially by different AI development agents.

To ensure continuity:

- Review this README before making significant changes.
- Review the latest development log before continuing existing work.
- Do not assume that a planned feature has already been implemented.
- Update documentation whenever a significant feature or modification is completed.
- Record unfinished tasks and known issues.
- Preserve working functionality when applying patches.
- Clearly distinguish simulated frontend processes from implemented backend functionality.

The `docs/DEVELOPMENT_LOG.md` file should serve as the ongoing record of development progress.

---

## 16. Long-Term Roadmap

### Phase 1 — Frontend Foundation
- Application branding.
- Responsive dashboards.
- Rider and agent interfaces.
- Payment simulation.
- Rewards and commission simulation.
- Wallet and float interfaces.

### Phase 2 — Backend Foundation
- Laravel backend.
- MySQL database.
- Authentication and permissions.
- Participant management.
- Transaction infrastructure.

### Phase 3 — Payment Integrations
- SALAMTEL integration.
- Payment verification.
- Transaction reconciliation.
- Additional payment providers.

### Phase 4 — Financial Ecosystem
- Automated reward allocation.
- Commission management.
- Float management.
- Wallet accounting.
- Financial reports.

### Phase 5 — Expansion
- Multiple electric mobility operators.
- Advanced analytics.
- Fleet management.
- Loyalty programmes.
- Additional financial and mobility services.

---

## 17. Project Identity

**Product Name:** ZingaPay

**Tagline:** Powering Every Journey.

**Industry:** Financial Technology (FinTech) / Electric Mobility

**Initial Market:** Uganda

**Primary Focus:** Digital payments, transaction incentives, commissions and financial services for electric mobility participants.

**Development Approach:** Frontend-first, modular and integration-ready.

---

## 18. Important Notice

ZingaPay is currently a development project and frontend prototype.

It is not yet a live payment service. Any displayed payment processing, financial balances, commissions or rewards are simulated until the relevant backend, payment integrations, financial arrangements and regulatory requirements have been implemented and satisfied.

---

**ZingaPay — Powering Every Journey.**
