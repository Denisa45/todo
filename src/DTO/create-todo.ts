import { IsDate, IsNotEmpty, MaxLength } from "class-validator";

export class CreateTodoDta{
    @IsNotEmpty()
    @MaxLength(15,{message:'Max lenght is 15 characters'})
    title:string;
    @IsNotEmpty()
    description:string;
}