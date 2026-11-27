# FLAIR — Food Lifecycle, Analytics, Inventory & Reconciliation

An industry-grade food manufacturing ERP, BOM production costing engine, GST billing platform, and audit reporting system built with **Python Django**, **PostgreSQL / SQLite**, **HTMX**, **Tailwind CSS**, **Chart.js**, **ReportLab**, and **OpenPyXL / Pandas**.

Designed with **Modern South Indian Industrial Minimalism** (*Warm Cream `#F4EBDD`*, *Deep Vermilion `#852E32`*, *Charcoal `#292722`*, *Muted Brass `#D6B98C`*, *Manrope* & *IBM Plex Mono*).

---

## Key Engineering Capabilities

- **Ledger-Backed Inventory**: Stock balances cannot be manually overwritten; every inward/outward movement writes an immutable `InventoryTransaction` inside `transaction.atomic()` with `select_for_update()` locks.
- **Production Engine & Costing**: Configurable BOMs with unit conversions (`kg ↔ g`, `L ↔ ml`, `pcs`, `pkt`, `ctn`), weighted-average raw material valuation, damaged packaging write-offs, configurable ±3% variance alerts, and actual cost-per-good-packet allocation (materials + packaging + labour + utilities).
- **Order-to-Cash & GST Compliance**: Mobile-friendly sales order entry with live HTMX stock checks, oversell/shortage flagging, intra-state CGST+SGST vs inter-state IGST calculation, immutable posted invoices with Credit Note cancellation, batch-linked dispatches, and receivables ageing.
- **End-to-End Batch Traceability**: Forward and backward lot tracing from Supplier GRN → Production Run → Material Issues → Finished Goods Batch → Dispatch → Customer Invoice.
- **Audit & Reporting Centre**: 14 exportable reports with date filtering and **CSV (Pandas)**, **Excel (.xlsx, OpenPyXL)**, and **PDF (ReportLab)** downloads, plus formal GST Tax Invoice PDFs.

---

## Local Setup & Deployment

### 1. Create Virtual Environment & Install Dependencies
```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
npm install
npm run build:css
```

### 2. Configure Database (PostgreSQL or SQLite Fallback)
Copy `.env.example` to `.env`:
- **Local Development (SQLite fallback)**: Leave `DATABASE_URL=` blank.
- **PostgreSQL**: Set `DATABASE_URL=postgres://flair_user:flair_pass@localhost:5432/flair_db`.

### 3. Migrate, Seed Benchmark Scenario & Run
```powershell
python manage.py migrate
python manage.py seed_benchmark
python manage.py runserver
```
Open `http://127.0.0.1:8000/` in your browser.

---

## Test Login Credentials (Password: `flair@2026`)

| Role | Username | Access Scope |
| :--- | :--- | :--- |
| **Owner** | `owner` | Executive dashboard, all 14 reports, batch traceability, audit logs, full plant visibility |
| **Auditor (Read-Only)** | `auditor` | Strictly read-only across all modules (HTTP 403 on all mutations), exports & audit trail |
| **Factory Admin** | `admin_factory` | Master data, order stock review/approval, GST invoicing, dispatch, payments |
| **Production Supervisor** | `supervisor` | Purchases/GRN, BOMs, material issues, production runs, wastage & variance |
| **Sales Executive A** | `sales_a` | Mobile-ready sales orders & customer sales (Tamil Nadu) |
| **Sales Executive B** | `sales_b` | Mobile-ready sales orders & customer sales (Karnataka) |

---

## Mandatory Benchmark Verification (`Murukku 200 g`)

Run the automated test suite verifying all 17 benchmark transactions, unit conversions, GST rules, RBAC enforcement, and report exports:
```powershell
python manage.py test tests -v 2
```

Derived benchmark results verified by `tests/test_benchmark_e2e.py`:
- **Closing Stock**: Flour `120 kg` (W.Avg `₹43.125/kg`), Oil `19.5 L`, Spice Mix `3.8 kg`, Pouches `306 pcs`, Cartons `21 pcs`
- **Finished Goods**: `238 packets` after production → `88 packets` after 150-packet dispatch
- **Variances**: Yield `-6.00%`, Cooking Oil `+5.00%` (both flagged via `VarianceAlert`)
- **Cost per Good Packet**: `₹5,855.00 / 188 packets = ₹31.14/packet`
- **Retailer A Invoice (TN)**: Taxable `₹7,500.00` + CGST `₹187.50` + SGST `₹187.50` = `₹7,875.00` (Paid `₹4,000.00`, Outstanding `₹3,875.00`)
- **Distributor B Order (KA)**: `120 packets` requested vs `88` available → `INSUFFICIENT_STOCK` (`32 packets` shortage flagged)

---

## Documentation
- [ER Diagram & Schema Dictionary](docs/ER_DIAGRAM.md)
- [Engineering & Costing Design Note](docs/DESIGN_NOTE.md)
