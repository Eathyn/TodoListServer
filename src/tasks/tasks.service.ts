import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class TasksService {
  // 注入 PrismaService
  constructor(private prisma: PrismaService) {}

  create(createTaskDto: CreateTaskDto, userId: number) {
    return this.prisma.task.create({
      data: {
        // 临时代码：因为我们还没做登录，先随便找个 userId (比如 1)
        userId,
        title: createTaskDto.title,
        description: createTaskDto.description,
      },
    });
  }

  findAll(userId: number) {
    return this.prisma.task.findMany({
      where: {
        userId,
      },
    });
  }

  findOne(id: number, userId: number) {
    return this.prisma.task.findFirst({
      where: {
        id,
        userId,
      },
    });
  }

  async update(id: number, updateTaskDto: UpdateTaskDto, userId: number) {
    const result = await this.prisma.task.updateMany({
      where: {
        id,
        userId,
      },
      data: updateTaskDto,
    });
    // 如果没更新到，说明任务不存在，或者不是你的
    if (result.count === 0) {
      throw new NotFoundException('任务不存在或权限不足');
    }
    return {
      message: '更新成功',
    };
  }

  async remove(id: number, userId: number) {
    const result = await this.prisma.task.deleteMany({
      where: {
        id,
        userId,
      },
    });
    if (result.count === 0) {
      throw new NotFoundException('任务不存在或权限不足');
    }
    return {
      message: '删除成功',
    };
  }
}
