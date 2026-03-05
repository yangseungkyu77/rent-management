
# Blueprint: Rent Management Application

## Overview

This application provides two interfaces for managing and viewing rent payment history: one for landlords and one for tenants.

- **Landlord Page (`landlord.html`):** Allows landlords to record and manage rent payment details.
- **Tenant Page (`tenant.html`):** Allows tenants to view their rent payment history.

## Features

### Landlord Page

- **Title:** "임대료 납부 내역 기록" (Rent Payment History)
- **Year Tabs:**
  - Tabs for each year (e.g., 2025, 2026).
  - A "+" button to add new years.
  - "<" and ">" buttons to reorder the year tabs.
- **Payment Table:**
  - A table with columns for "Month", "Payment Date", and "Payment Amount".
  - 12 rows for each month of the year.
  - "Payment Date" and "Payment Amount" are editable fields.
- **Save Button:**
  - A "저장하기" (Save) button to persist the data.

### Tenant Page

- **Title:** "임대료 납부 내역" (Rent Payment Details)
- **Read-Only View:**
  - Displays the same year tabs and payment table as the landlord page.
  - All fields are read-only.

## Technical Design

- **Frontend:**
  - The application will be built using HTML, CSS, and JavaScript, without any external frameworks.
  - Web Components will be used to create a reusable `rent-table` component.
- **Data Storage:**
  - Rent payment data will be stored in the browser's `localStorage`. This allows the data to persist between sessions without requiring a backend database.
