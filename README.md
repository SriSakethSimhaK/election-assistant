# Interactive Election Assistant

## Overview

This project demonstrates a production-grade intelligent assistant that guides users through the election process using a decision-based system. It combines cloud integration, modular architecture, and real-time state management to provide a personalized and interactive experience.

## Key Features

* Decision-based user flow (not static content)
* Personalized journey based on user inputs
* Real-time state persistence (localStorage + cloud fallback)
* Back navigation and error correction
* Intelligent assistant guidance with reasoning
* English and Hindi multilingual support

## Google Services Integration

This system uses Firebase as a core backend service:

* Firebase Firestore for session storage
* Anonymous Authentication for user identity
* Structured session data with:
  * userId
  * sessionStatus
  * createdAt (serverTimestamp)
  * lastUpdated
* Optimized database queries using:
  * orderBy + limit for efficient retrieval
* Cloud fallback architecture:
  localStorage → Firestore → default

## System Architecture

The application follows a modular architecture with clear separation of concerns:

* stateManager: manages application state and history
* decisionEngine: controls dynamic user flow
* assistantEngine: generates contextual guidance
* uiRenderer: handles safe DOM updates
* storageService: manages persistence (local + cloud)
* validators: ensures input correctness
* helpers: reusable utility functions

## Testing

The system includes a comprehensive testing framework:

### Unit Testing

* decision logic validation
* input validation

### Functional Testing

* user journey simulation (eligibility → registration → voting)

### Integration Testing

* full system flow validation
* persistence behavior testing

### Coverage

* boundary conditions (age 0, 18, 120)
* invalid inputs
* complete flow verification

All tests execute automatically on application load.

## Accessibility

The application follows accessibility best practices:

* ARIA-compliant UI elements
* role attributes for screen readers
* keyboard navigation support
* proper heading hierarchy
* descriptive labels for all interactive elements

## Security

The system implements defensive programming:

* input validation and sanitization
* prevention of invalid state transitions
* safe handling of null/undefined values
* avoidance of unsafe DOM injection

## Performance

* lightweight architecture (no heavy frameworks)
* optimized rendering logic
* efficient cloud queries
* fast load times

## How It Works

1. User inputs are collected step-by-step
2. stateManager updates system state
3. decisionEngine determines next step
4. assistantEngine provides contextual guidance
5. uiRenderer updates interface
6. storageService saves progress locally and to cloud

## Tech Stack

* HTML5
* Vanilla CSS
* Vanilla JavaScript
* Firebase Firestore (Google Cloud)
* Firebase Authentication

## Goal

This project demonstrates a scalable, secure, and intelligent assistant system with real-world cloud integration and production-ready architecture.
