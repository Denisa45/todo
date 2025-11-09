import { Inject, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateTodoDta } from 'src/DTO/create-todo';
import { TodoEntity, TodoStatus } from 'src/Entity/todo.entity';
import { UserEntity } from 'src/Entity/user.entity';
import { Repository } from 'typeorm';

@Injectable()
export class TodoService {
    constructor(@InjectRepository(TodoEntity)private repo:Repository<TodoEntity>){}
    async getAllTodos(user:UserEntity){
        const query = await this.repo.createQueryBuilder('todo');
        query.where(`todo.userId=:userId`, {userId : user.id});

        try{
           return  await query.getMany();
        }catch(err){
            throw new NotFoundException('no todo found');
        }
    }

   async createTodo(createTodoDto: CreateTodoDta, user: UserEntity) {
  // Use the enum for status
  const todo = this.repo.create({
    ...createTodoDto, // title, description
    status: TodoStatus.OPEN, // use enum
    user,                // link the user entity
  });

  try {
    return await this.repo.save(todo);
  } catch (err) {
    console.error(err);
    throw new InternalServerErrorException(
      'Something went wrong while creating the todo',
    );
  }
}

   async update(id:number,status:TodoStatus, user:UserEntity){
            const todo = await this.repo.findOne({ where: { id, userId: user.id } });

            if(!todo) { throw new NotFoundException('todo not found');}
            todo.status=status;


            try{
                return this.repo.save(todo);
            }catch(err){
                            throw new InternalServerErrorException('Smth went wrong ');

            }
    }

    async delete(id:number,user:UserEntity){
        const result=await this.repo.delete({id,userId:user.id});
        
        if(result.affected==0){
            throw new NotFoundException("todo not deleted");
        }
        else {
            return {success:true};
        }
    }

}
