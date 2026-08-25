# Product Brief

## Product

AURUM / STOCK — Mainboard Inventory

## Users

- `admin`: เจ้าหน้าที่ดูแลคลังสินค้า สามารถค้นหา เพิ่ม แก้ไข และลบสินค้า
- `user`: ผู้ใช้งานทั่วไป สามารถเข้าสู่ระบบ ดูรายการ ค้นหา และกรองสินค้า

## Product Purpose

Provide a clear, assignment-ready motherboard inventory application that loads product data from an Express API and Cloud MySQL database. The product should make stock health easy to understand, support fast search, and protect product mutations with authenticated admin access.

## Core Workflow

1. The user signs in with an existing Cloud Database account.
2. The app stores the JWT session securely and requests the product catalog.
3. The user searches by product name, category, or SKU.
4. Admin users can add, edit, or delete products.
5. Delete always requires confirmation and the API verifies the admin role.

## Brand Personality

Confident, distinctive, approachable. The interface should feel technically capable and memorable while remaining immediately understandable.

## Anti-references

Avoid generic template dashboards, muted interfaces with weak hierarchy, overly decorative gaming aesthetics, cluttered information density, and interactions that hide essential product data.

## Design Principles

1. Make stock health understandable at a glance.
2. Keep the primary inventory workflow obvious and direct.
3. Use distinctive visual character in service of hierarchy, not decoration.
4. Preserve useful feedback for loading, errors, filtering, and empty results.
5. Treat mobile and web as equally intentional presentation surfaces.

## Accessibility & Inclusion

Target WCAG AA contrast, readable type, minimum 44-pixel touch targets, non-color status cues, clear accessibility labels, and reduced-motion-aware transitions.
