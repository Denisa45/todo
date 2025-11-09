import { Injectable, InternalServerErrorException, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { UserEntity } from 'src/Entity/user.entity';
import { Repository } from 'typeorm';
import { RegisterUserDto } from 'src/DTO/registerUser.dto';
import * as bcrypt from 'bcryptjs';
import { UserLoginDto } from 'src/DTO/user.login.dto';
import { JwtService } from '@nestjs/jwt';
@Injectable()
export class AuthService {
    constructor(
        @InjectRepository(UserEntity)
        private repo:Repository<UserEntity>,
        private jwt:JwtService
    ){}
   async registerUser(registerDTO: RegisterUserDto) {
  const { username, password } = registerDTO;

  // Check if user already exists
  const existingUser = await this.repo.findOne({ where: { username } });
  if (existingUser) {
    throw new InternalServerErrorException('Username already exists');
  }

  // Hash password
  const hashed = await bcrypt.hash(password, 12);
  const salt = await bcrypt.genSalt();

  // Create user entity
  const user = this.repo.create({
    username,
    password: hashed,
    salt,
  });

  try {
    // Save to DB
    const savedUser = await this.repo.save(user);
    return {
      message: 'User registered successfully!',
      user: {
        id: savedUser.id,
        username: savedUser.username,
      },
    };
  } catch (err) {
    console.error(err);
    throw new InternalServerErrorException(
      'Something went wrong while creating the user',
    );
  }
}


    async loginUser(userLoginDTO: UserLoginDto) {
    const { username, password } = userLoginDTO;

    const user = await this.repo.findOne({ where: { username } });

    if (!user) {
        throw new UnauthorizedException('Invalid credentials');
    }

    const isPasswordMatch = await user.verifyPassword(password);

    if (isPasswordMatch) {
        const jwtPayload = { username };
        const jwtToken = await this.jwt.signAsync(jwtPayload, {
            expiresIn: '1d',
            algorithm: 'HS512', 
        });

        return { token: jwtToken }; 
    } else {
        throw new UnauthorizedException('Invalid credentials');
    }
}

}
