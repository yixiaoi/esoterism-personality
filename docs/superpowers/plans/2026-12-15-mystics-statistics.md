# Mystics Pages Statistics Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Publish approved ZIP to both existing Pages with shared anonymous response statistics.
**Architecture:** Buildless static site copied into dist, GitHub Pages artifact workflow, Cloudflare Pages Functions with a D1 binding. Server validates full questionnaire and recalculates results, inserts once by submission UUID. Authenticated dashboard loads aggregates and exports CSV.
**Tech Stack:** HTML/JS, Node test runner, SQLite/D1, Pages Functions.
**Spec:** docs/superpowers/specs/2026-12-15-mystics-statistics.md

## Global Constraints
Only website assets from ZIP are public. No paid upgrades. Preserve existing uncommitted user work. One database shared by both origins. No IP/name collection. No secrets in Git.

## Review Focus
Duplicate sends; malformed/incomplete payloads; zero usable answers; database quota/network failure; unauthenticated statistics access and CSV injection.

### Task 1: Website and response model
- [x] Test valid 36/72 answers, invalid/extra keys, skip values, score parity and idempotent compact encoding.
- [x] Implement backend model using provided scoring and generated public metadata.
- [x] Add static copy build and retain font/author notices.

### Task 2: Collection and statistics
- [x] Test collection origin/size/auth/duplicate handling and SQLite persistence/filters.
- [x] Implement /api/collect, /api/stats with D1 and Basic authentication; schema.sql; aggregate question and result distributions.
- [x] Add client retry queue and completion-only hook; no await in user flow.
- [x] Add private dashboard and CSV export.

### Task 3: Deploy and verify
- [x] Run tests/build and independent review; fix issues with regression coverage.
- [x] Provision free D1 and bind MYSTICS_DB; set ADMIN_PASSWORD secret through Cloudflare UI.
- [x] Push exact reviewed source to deployment main and monitor both deployments.
- [x] Verify live website, complete sample with excluded test header, authenticated statistics, deduplication, both origins, and CSV. QA rows are isolated with is_test=1 and excluded by default; no production deletion required.
