import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Query,
} from '@nestjs/common';
import type { Task } from './entities/task.entity';
import type { CreateTaskDto } from './dto/create-task.dto';

@Controller('tasks')
export class TasksController {
  private tasks: Task[] = [
    {
      id: '1',
      title: 'Buy groceries',
      description: 'Milk, bread, eggs',
      status: 'pending',
      priority: 'high',
      createdAt: '2025-01-01T10:00:00.000Z',
    },
    {
      id: '2',
      title: 'Write report',
      description: 'Monthly status report',
      status: 'in-progress',
      priority: 'medium',
      createdAt: '2025-01-02T10:00:00.000Z',
    },
    {
      id: '3',
      title: 'Submit assignment',
      description: 'Lab 6 tasks',
      status: 'done',
      priority: 'low',
      createdAt: '2025-01-03T10:00:00.000Z',
    },
  ];

  // GET /tasks
  @Get()
  findAll(): Task[] {
    return this.tasks;
  }

  // GET /tasks/search?status=pending
  // Важливо: цей маршрут оголошується ДО @Get(':id')
  @Get('search')
  findByStatus(@Query('status') status?: string): Task[] {
    if (!status) return this.tasks;
    return this.tasks.filter((task) => task.status === status);
  }

  // GET /tasks/:id
  @Get(':id')
  findOne(@Param('id') id: string): Task | { message: string } {
    const task = this.tasks.find((t) => t.id === id);
    if (!task) {
      return { message: `Task with id "${id}" not found` };
    }
    return task;
  }

  // POST /tasks
  @Post()
  create(@Body() dto: CreateTaskDto): Task {
    const newTask: Task = {
      id: Date.now().toString(),
      title: dto.title,
      description: dto.description ?? '',
      status: 'pending',
      priority: dto.priority,
      createdAt: new Date().toISOString(),
    };

    this.tasks.push(newTask);
    return newTask;
  }

  // DELETE /tasks/:id
  @Delete(':id')
  remove(@Param('id') id: string): { message: string } {
    const index = this.tasks.findIndex((t) => t.id === id);
    if (index === -1) {
      return { message: `Task with id "${id}" not found` };
    }

    this.tasks.splice(index, 1);
    return { message: `Task with id "${id}" has been deleted` };
  }
}
