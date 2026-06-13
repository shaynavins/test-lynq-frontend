import express, { Express, Request, Response } from 'express';
import { z } from 'zod';
import { PrismaClient } from '@prisma/client';

// Generated types
interface Users {
  id: string;
  email: string;
  name: string | null;
}

interface Tasks {
  id: string;
  title: string;
  description: string | null;
  priority: string;
  due_date: string | null;
  status: string;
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
// Get all Userss
app.get('/userss', async (req: Request, res: Response) => {
  try {
    const records = await prisma.userss.findMany({
      orderBy: { createdAt: 'desc' },
      take: 100, // Limit to prevent abuse
    });

    res.json(records);
  } catch (error) {
    console.error('Error fetching userss:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Create a new Users
app.post('/userss', async (req: Request, res: Response) => {
  try {
    const data = req.body;

    // Basic validation - ensure required fields are present
    if (!data || typeof data !== 'object') {
      return res.status(400).json({ error: 'Invalid request body' });
    }

    const record = await prisma.userss.create({
      data: {
        ...data,
        createdAt: new Date(),
      },
    });

    res.status(201).json(record);
  } catch (error) {
    console.error('Error creating userss:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get a Users by ID
app.get('/userss/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    
    if (!id) {
      return res.status(400).json({ error: 'ID is required' });
    }

    const record = await prisma.userss.findUnique({
      where: { id },
    });

    if (!record) {
      return res.status(404).json({ error: 'userss not found' });
    }

    res.json(record);
  } catch (error) {
    console.error('Error fetching userss:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Update a Users
app.put('/userss/:id', async (req: Request, res: Response) => {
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
    const existing = await prisma.userss.findUnique({
      where: { id },
    });

    if (!existing) {
      return res.status(404).json({ error: 'userss not found' });
    }

    const record = await prisma.userss.update({
      where: { id },
      data: {
        ...data,
        updatedAt: new Date(),
      },
    });

    res.json(record);
  } catch (error) {
    console.error('Error updating userss:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Delete a Users
app.delete('/userss/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ error: 'ID is required' });
    }

    // Check if record exists
    const existing = await prisma.userss.findUnique({
      where: { id },
    });

    if (!existing) {
      return res.status(404).json({ error: 'userss not found' });
    }

    await prisma.userss.delete({
      where: { id },
    });

    res.json({ success: true, id });
  } catch (error) {
    console.error('Error deleting userss:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get all Taskss
app.get('/taskss', async (req: Request, res: Response) => {
  try {
    const records = await prisma.taskss.findMany({
      orderBy: { createdAt: 'desc' },
      take: 100, // Limit to prevent abuse
    });

    res.json(records);
  } catch (error) {
    console.error('Error fetching taskss:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Create a new Tasks
app.post('/taskss', async (req: Request, res: Response) => {
  try {
    const data = req.body;

    // Basic validation - ensure required fields are present
    if (!data || typeof data !== 'object') {
      return res.status(400).json({ error: 'Invalid request body' });
    }

    const record = await prisma.taskss.create({
      data: {
        ...data,
        createdAt: new Date(),
      },
    });

    res.status(201).json(record);
  } catch (error) {
    console.error('Error creating taskss:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get a Tasks by ID
app.get('/taskss/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    
    if (!id) {
      return res.status(400).json({ error: 'ID is required' });
    }

    const record = await prisma.taskss.findUnique({
      where: { id },
    });

    if (!record) {
      return res.status(404).json({ error: 'taskss not found' });
    }

    res.json(record);
  } catch (error) {
    console.error('Error fetching taskss:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Update a Tasks
app.put('/taskss/:id', async (req: Request, res: Response) => {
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
    const existing = await prisma.taskss.findUnique({
      where: { id },
    });

    if (!existing) {
      return res.status(404).json({ error: 'taskss not found' });
    }

    const record = await prisma.taskss.update({
      where: { id },
      data: {
        ...data,
        updatedAt: new Date(),
      },
    });

    res.json(record);
  } catch (error) {
    console.error('Error updating taskss:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Delete a Tasks
app.delete('/taskss/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ error: 'ID is required' });
    }

    // Check if record exists
    const existing = await prisma.taskss.findUnique({
      where: { id },
    });

    if (!existing) {
      return res.status(404).json({ error: 'taskss not found' });
    }

    await prisma.taskss.delete({
      where: { id },
    });

    res.json({ success: true, id });
  } catch (error) {
    console.error('Error deleting taskss:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});


// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

export default app;