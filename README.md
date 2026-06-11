# TaskApp - Task Management Frontend

A modern task management application built with React and Vite.

## Features

- **Dashboard** - Overview metrics and statistics
- **Tasks** - Create, view, and manage tasks with priority levels
- **Users** - View and manage team members with roles

## Tech Stack

- React 18 + Vite
- React Router for navigation
- Modern CSS styling

## Development

```bash
npm install
npm run dev
```

## About LYNQ Integration

This is a **UI-first frontend** designed to work with LYNQ.

When you connect this repo to LYNQ, it will analyze the UI and infer the database schema:

- **Users** table with roles (Admin, Manager, Member) and status tracking
- **Tasks** table with title, description, priority, assignee, and due date
- **Dashboard metrics** showing counts and statistics

LYNQ will:
1. Parse this React frontend
2. Identify the data entities from the UI components
3. Generate the PostgreSQL schema automatically
4. Create migrations
5. Provision your database

Then you can connect this frontend to the auto-generated backend!

## Schema Inference

LYNQ should infer these entities from analyzing the UI:

```
Users:
- id (primary key)
- name
- email
- role (admin, manager, member)
- status (active, inactive)
- joined_date

Tasks:
- id (primary key)
- title
- description
- priority (high, medium, low)
- assigned_user_id (foreign key)
- due_date
- status
- created_at

Dashboard metrics:
- total_users
- active_tasks
- completed_tasks
```
