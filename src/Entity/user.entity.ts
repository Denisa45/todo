import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import * as bcrypt from 'bcryptjs';
import { TodoEntity } from "./todo.entity";
@Entity('users')
export class UserEntity{
    @PrimaryGeneratedColumn()
    id:number;

    @Column()
    username:string;

    @Column()
    password:string;

    @Column()
    salt:string;

    async verifyPassword(password:string){
        //const hash=await bcrypt.hash(password,this.salt);
        //return === this.password;
        return await bcrypt.compare(password,this.password);
    }
    
    @OneToMany(()=> TodoEntity, (todo)=>todo.user)
    todos:TodoEntity[];
}