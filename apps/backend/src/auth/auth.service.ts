import { Injectable, BadRequestException, UnauthorizedException } from '@nestjs/common';
import * as bcrypt from 'bcrypt'
import {UsersService} from "../users/users.service"
import {RegisterDto} from './dto/register.dto'
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from './dto/login.dto';


@Injectable()
export class AuthService {
    constructor (private usersService: UsersService, private jwtService: JwtService) {}

    async register(dto: RegisterDto) {
        const existingUser = await this.usersService.findByEmail(dto.email)
        
        if (existingUser) {
            throw new BadRequestException('EMAIL ALREDY EXISTS')
        }

        const passwordHash = await bcrypt.hash(dto.password,10)

        const user = await this.usersService.create(
            dto.email,
            passwordHash
        );

        const accessToken = await this.jwtService.signAsync({
            sub: user.id,
            email: user.email
        })

        return {
            id: user.id,
            email: user.email,
            accessToken
            
        }

    }

   async login(dto: LoginDto) {
    const user = await this.usersService.findByEmail(dto.email)

    if(!user){
        throw new UnauthorizedException('INVALID CREDENTIALS')
    }

    const valid = await bcrypt.compare(dto.password, user.passwordHash)

    if(!valid) {
        throw new UnauthorizedException('INVALID CREDEINTIALS')
    }

    const accessToken = await this.jwtService.signAsync({
        sub: user.id,
        email: user.email
    });

    return {
        accessToken
    }
   }
}
