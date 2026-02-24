# **App Name**: Awan Aluminum Account Software

## Core Features:

- Secure Authentication & Authorization: User login via Firebase Email/Password with secure, role-based access for different user types, ensuring data integrity.
- Interactive Dashboard: A comprehensive dashboard providing an at-a-glance overview of key business metrics such as Total Sales, Total Receivable, Total Inventory Value, and Recent Invoices using clean, premium UI cards.
- Comprehensive Inventory Management: Module to add new items with unique codes, sections, colors, fits, thickness, rate, and unit (feet). Features include editing/deleting items, searching by item code, filtering by section/color, and tracking stock quantities, all stored in Firebase Firestore.
- Dynamic Rate List Module: Displays all inventory items with their current rates. Provides a printable rate list and maintains a history of rate updates for transparency.
- Streamlined Estimate & Invoice Creation: Create new estimates by selecting items, auto-fetching thickness and rates. Supports conversion of estimates directly into invoices with a custom layout and specific calculation logic. The rate column is hidden from the main screen view but visible and detailed in the print version, including the '18 Feet Column' logic.
- Customer Ledger System: Manage customer accounts with credit/debit entries, payment logging, and automatic balance calculation. Provides functionality to print detailed customer ledgers.
- AI-Powered Invoice Data Validation Tool: A generative AI tool that automatically checks for potential errors, missing information, or inconsistencies in invoice entries and other critical forms before saving, ensuring data accuracy and compliance with business logic.

## Style Guidelines:

- The chosen color scheme is light, reflecting professionalism and cleanliness. The primary brand color, inspired by modern metallic tones and trust, is a sophisticated blue (#3366CC). This ensures a strong brand presence while maintaining a clean aesthetic appropriate for an ERP.
- The background color is a very light, desaturated blue-grey (#E8EAEE), providing a soft, unobtrusive canvas that enhances content readability and contributes to the 'glass effect' aesthetic without visual clutter.
- The accent color is a rich, deeper purple-blue (#391DC9). This analogous color provides a striking contrast for key actions and highlights, drawing attention effectively without being overly bright or distracting, perfectly aligning with a premium feel.
- The body and headline font is 'Inter' (sans-serif). Its modern, objective, and neutral aesthetic ensures high legibility across all data-intensive modules and makes it ideal for both concise labels and longer descriptions in a professional ERP.
- Use crisp, minimalist line icons throughout the application. These icons should be visually consistent, contributing to a clean and modern user experience akin to a professional ERP system. Opt for subtle soft shadows for a 'premium' effect.
- A responsive, modular, and grid-based layout ensures optimal viewing across desktop and tablet devices. Emphasis on clear hierarchy, generous whitespace, soft shadows, and subtle glass effects to create a premium and organized UI.
- Subtle, smooth transition animations for page navigation, module changes, and data updates. Implement micro-interactions on button clicks and form submissions to provide immediate feedback, enhancing the 'fast' and responsive user experience.