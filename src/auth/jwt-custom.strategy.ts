import { PassportStrategy } from "@nestjs/passport";
import { InjectRepository } from "@nestjs/typeorm";
import { UserEntity } from "src/Entity/user.entity";
import { Repository } from "typeorm";
import { Strategy, ExtractJwt } from 'passport-jwt';
import { UnauthorizedException } from "@nestjs/common";

export class JwtCustumStrategy extends PassportStrategy(Strategy){
    constructor(@InjectRepository(UserEntity) private repo:Repository<UserEntity>){
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            secretOrKey:'anythinguwant' // from auth.module
        })
    }

    async validate(payload : {username:string}){
         const {username}=payload;
         const user= await this.repo.findOne({where : {username}});

         if(!user){
            throw new UnauthorizedException();
         }

         return user;
    }
}