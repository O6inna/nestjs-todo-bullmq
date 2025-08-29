import { Injectable, UnauthorizedException, ConflictException } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import { InjectModel } from '@nestjs/mongoose'
import { Todo } from './todo.model'
import { Model } from 'mongoose'
import { CreateTodoDto } from './todoDtos/createtododto'
import { Types } from 'mongoose'
import { PlainItodo } from './todoDtos/Itodo'
import { ITodo } from './todoDtos/Itodo'
import { BadRequestException } from '@nestjs/common'
@Injectable()
export class Todoservice {
    constructor(@InjectModel(Todo.name) private todoModel: Model<Todo>) { }
    async CreateTodo(todo: PlainItodo, userId: Types.ObjectId) {
        const createdTodo = await this.todoModel.create({ ...todo, Owner: userId })
        return createdTodo
    }

    async GetAllTodos(userId: Types.ObjectId) {
        const todos = await this.todoModel.find({ Owner: userId }).populate('Owner', 'username email').lean()
        return todos;
    }

    async markTodoAsComplete(id: string) {

        if (!Types.ObjectId.isValid(id)) {
            throw new BadRequestException('Invalid Todo ID');
        }
        const todo = await this.todoModel.findByIdAndUpdate(
            id,{ complete: true },{ new: true }
        );
        if (!todo) {
            throw new BadRequestException('this todo does not exist')
        }
        return { message: "todo successfully updated " }


    }

    async deleteTodo(id: string) {

        if (!Types.ObjectId.isValid(id)) {
            throw new BadRequestException('Invalid Todo ID');
        }
        const deletedtodo = await this.todoModel.findByIdAndDelete(id)
        if (!deletedtodo) {
            throw new BadRequestException('this todo does not exist')
        }
        return { message: "todo deleted successfully" }

    }
}