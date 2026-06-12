import express, { Express, Request, Response } from 'express';
import { z } from 'zod';
import { PrismaClient } from '@prisma/client';

// Generated types
interface User {
  id: number;
  email: string;
  password: string;
  name: string | null;
  createdAt: Date;
  updatedAt: Date;
  tasks: any;
}

interface Task {
  id: number;
  title: string;
  description: string | null;
  status: string;
  priority: string;
  dueDate: Date | null;
  userId: number;
  user: any;
  createdAt: Date;
  updatedAt: Date;
}

// Initialize Express app
const app: Express = express();
const PORT = process.env.PORT || 3001;
const prisma = new PrismaClient();

// Middleware
app.use(express.json());

// Request logging
app.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`);
  next();
});

// Error handling middleware
app.use((err: any, req: Request, res: Response, next: any) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.message });
});

// Health check
app.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'ok', service: 'lynq-generated-backend' });
});

process.on('SIGINT', async () => {
  await prisma.$disconnect();
  process.exit(0);
});

process.on('SIGTERM', async () => {
  await prisma.$disconnect();
  process.exit(0);
});

// Generated routes
// Get all Users
app.get('/users', async (req: Request, res: Response) => {
  try {
    const records = await prisma.user.findMany({
      orderBy: { createdAt: 'desc' },
      take: 100, // Limit to prevent abuse
    });

    res.json(records);
  } catch (error) {
    console.error('Error fetching user:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Create a new User
app.post('/users', async (req: Request, res: Response) => {
  try {
    const data = req.body;

    // Basic validation - ensure required fields are present
    if (!data || typeof data !== 'object') {
      return res.status(400).json({ error: 'Invalid request body' });
    }

    const record = await prisma.user.create({
      data: {
        ...data,
        createdAt: new Date(),
      },
    });

    res.status(201).json(record);
  } catch (error) {
    console.error('Error creating user:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get a User by ID
app.get('/users/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    
    if (!id) {
      return res.status(400).json({ error: 'ID is required' });
    }

    const record = await prisma.user.findUnique({
      where: { id },
    });

    if (!record) {
      return res.status(404).json({ error: 'user not found' });
    }

    res.json(record);
  } catch (error) {
    console.error('Error fetching user:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Update a User
app.put('/users/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const data = req.body;

    if (!id) {
      return res.status(400).json({ error: 'ID is required' });
    }

    if (!data || typeof data !== 'object') {
      return res.status(400).json({ error: 'Invalid request body' });
    }

    // Check if record exists
    const existing = await prisma.user.findUnique({
      where: { id },
    });

    if (!existing) {
      return res.status(404).json({ error: 'user not found' });
    }

    const record = await prisma.user.update({
      where: { id },
      data: {
        ...data,
        updatedAt: new Date(),
      },
    });

    res.json(record);
  } catch (error) {
    console.error('Error updating user:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Delete a User
app.delete('/users/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ error: 'ID is required' });
    }

    // Check if record exists
    const existing = await prisma.user.findUnique({
      where: { id },
    });

    if (!existing) {
      return res.status(404).json({ error: 'user not found' });
    }

    await prisma.user.delete({
      where: { id },
    });

    res.json({ success: true, id });
  } catch (error) {
    console.error('Error deleting user:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get all Tasks
app.get('/tasks', async (req: Request, res: Response) => {
  try {
    const records = await prisma.task.findMany({
      orderBy: { createdAt: 'desc' },
      take: 100, // Limit to prevent abuse
    });

    res.json(records);
  } catch (error) {
    console.error('Error fetching task:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Create a new Task
app.post('/tasks', async (req: Request, res: Response) => {
  try {
    const data = req.body;

    // Basic validation - ensure required fields are present
    if (!data || typeof data !== 'object') {
      return res.status(400).json({ error: 'Invalid request body' });
    }

    const record = await prisma.task.create({
      data: {
        ...data,
        createdAt: new Date(),
      },
    });

    res.status(201).json(record);
  } catch (error) {
    console.error('Error creating task:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get a Task by ID
app.get('/tasks/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    
    if (!id) {
      return res.status(400).json({ error: 'ID is required' });
    }

    const record = await prisma.task.findUnique({
      where: { id },
    });

    if (!record) {
      return res.status(404).json({ error: 'task not found' });
    }

    res.json(record);
  } catch (error) {
    console.error('Error fetching task:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Update a Task
app.put('/tasks/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const data = req.body;

    if (!id) {
      return res.status(400).json({ error: 'ID is required' });
    }

    if (!data || typeof data !== 'object') {
      return res.status(400).json({ error: 'Invalid request body' });
    }

    // Check if record exists
    const existing = await prisma.task.findUnique({
      where: { id },
    });

    if (!existing) {
      return res.status(404).json({ error: 'task not found' });
    }

    const record = await prisma.task.update({
      where: { id },
      data: {
        ...data,
        updatedAt: new Date(),
      },
    });

    res.json(record);
  } catch (error) {
    console.error('Error updating task:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Delete a Task
app.delete('/tasks/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ error: 'ID is required' });
    }

    // Check if record exists
    const existing = await prisma.task.findUnique({
      where: { id },
    });

    if (!existing) {
      return res.status(404).json({ error: 'task not found' });
    }

    await prisma.task.delete({
      where: { id },
    });

    res.json({ success: true, id });
  } catch (error) {
    console.error('Error deleting task:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});


// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

export default app;