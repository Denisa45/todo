import { Body,Controller,Get, Post, ValidationPipe ,Patch,Param,Delete, UseGuards} from '@nestjs/common';
import { TodoService } from './todo.service';
import { BadRequestException } from '@nestjs/common';
import { CreateTodoDta } from 'src/DTO/create-todo';
import { TodoStatus } from 'src/Entity/todo.entity';
import { TodoStatusValidationPipe } from 'src/pipes/TodoStatusValidation.pipes.';
import { AuthGuard } from '@nestjs/passport';
import { UserEntity } from 'src/Entity/user.entity';
import { User } from 'src/auth/user.docorator';
@Controller('todos')  // decorator that tells that the class is of type controller , 
@UseGuards(AuthGuard('jwt'))
export class TodoController {
    constructor(private todoService:TodoService){}

    // hhtp GET verb
    @Get()
    getAllTodos (
        @User() user:UserEntity
    ){
        //console.log(this.todoService.getAllTodos());
        return this.todoService.getAllTodos(user);
    }

    @Post()
    createNewTodo(@Body(ValidationPipe) data: CreateTodoDta,
                                    @User() user:UserEntity){
    return this.todoService.createTodo(data,user);
    }

    @Patch(':id')
    updateTodo(
        @Body('status',TodoStatusValidationPipe)status:TodoStatus,
        @Param('id')  id:number,
        @User() user:UserEntity
    ){
            return this.todoService.update(id,status,user);
    }

    @Delete(':id')
    deleteTodo(
        @Param('id') id:number,
        @User() user:UserEntity
    ){
        return this.todoService.delete(id,user);
    }



}
