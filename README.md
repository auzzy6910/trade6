# Trading Dashboard

A comprehensive trading dashboard application with trade logging, journaling, notes, and playbooks.

## Project Setup

To run this project, follow these steps:

1. Extract the zip file.
2. Run `npm install` to install dependencies.
3. Set up environment variables (see below).
4. Run `npm run dev` to start the development server.

## InsForge Backend Configuration

This project is now connected to InsForge backend. The frontend uses the InsForge SDK to interact with the database.

### Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
# InsForge Backend Configuration
VITE_INSFORGE_BASE_URL=https://fc2q7att.us-east.insforge.app
VITE_INSFORGE_ANON_KEY=your-anon-key-here
```

The anon key can be obtained from your InsForge backend dashboard or by using the InsForge MCP tools.

### Database Tables

The following tables have been created in the InsForge database:
- `trades` - Trade records
- `journal_entries` - Daily trading journal entries
- `notes` - Trading notes
- `playbooks` - Trading playbooks/strategies

All tables are configured with proper indexes for optimal performance.

## Development

- `npm run dev` - Start the frontend development server
- `npm run server` - Start the Express backend server (legacy, optional)
- `npm run dev:full` - Start both frontend and backend concurrently

## Features

- **Trade Management**: Log, view, and manage trading records
- **Daily Journal**: Track daily trading thoughts and reflections
- **Notes**: Create and organize trading notes
- **Playbooks**: Define and track trading strategies
- **Analytics**: View trading statistics and insights

This project was generated through Alpha. For more information, visit [dualite.dev](https://dualite.dev).