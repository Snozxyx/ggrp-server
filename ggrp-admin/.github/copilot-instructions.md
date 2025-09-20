<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

# GGRP Admin Panel - Development Guidelines

## Project Context
This is a Next.js TypeScript admin panel for managing a Grand Theft Auto V multiplayer roleplay server built on RageMP platform. The panel provides comprehensive administration tools for managing players, vehicles, businesses, houses, factions, and server operations.

## Tech Stack
- **Frontend**: Next.js 14 with App Router, TypeScript, Tailwind CSS
- **UI Components**: Custom components built with Radix UI primitives
- **Database**: MySQL/MariaDB with custom query builder
- **Styling**: Dark theme with custom admin color scheme
- **Icons**: Lucide React
- **State Management**: React hooks and context

## Color Scheme (Dark Theme Only)
- Background: `#0D0D0D` (admin-dark)
- Panels: `#1A1A1A` (admin-panel)  
- Borders: `#2A2A2A` (admin-border)
- Text: `#FFFFFF` (admin-text)
- Secondary Text: `#A1A1AA` (admin-text-secondary)
- Primary: `#3B82F6` (admin-primary)
- Success: `#10B981` (admin-success)
- Danger: `#EF4444` (admin-danger)
- Warning: `#F59E0B` (admin-warning)

## Coding Conventions

### File Structure
- Use the `src/` directory for all source code
- Components in `src/components/` with feature-based organization
- API routes in `src/app/api/`
- Types in `src/types/`
- Utilities in `src/lib/`

### Component Guidelines
- Use functional components with TypeScript
- Add `'use client'` directive for components using hooks
- Use Radix UI primitives for accessible components
- Follow the established admin color scheme
- Include proper TypeScript interfaces for all props

### Database Operations
- Use the `GGRPDatabase` class for all database operations
- Always handle errors and provide meaningful error messages
- Log all administrative actions for audit trail
- Use prepared statements to prevent SQL injection

### API Guidelines
- Use Next.js App Router API routes
- Return consistent JSON responses with `success`, `data`, and `error` fields
- Implement proper error handling and status codes
- Support pagination for large datasets

### Styling
- Use Tailwind CSS utility classes
- Prefer custom admin classes (admin-card, admin-button, etc.)
- Maintain consistent spacing and typography
- Use the custom scrollbar classes for better UX

## Database Schema Context
The project connects to a GGRP (GTA V roleplay) database with the following main entities:
- `account_entity`: Player accounts and data
- `vehicle_entity`: Player-owned vehicles
- `business_entity`: In-game businesses
- `house_entity`: Player-owned properties
- `faction_entity`: Player organizations
- `admin_logs`: Administrative action logging

## Security Considerations
- Always validate and sanitize user inputs
- Log all administrative actions with timestamps and admin identification
- Use environment variables for sensitive configuration
- Implement proper authentication and authorization
- Never expose sensitive database information in client-side code

## Performance Guidelines
- Use pagination for large datasets
- Implement proper loading states
- Use React Suspense where appropriate
- Optimize database queries with proper indexing
- Cache frequently accessed data when possible

## Testing
- Write unit tests for utility functions
- Test database operations with mock data
- Ensure all API endpoints handle edge cases
- Test responsive design on different screen sizes
