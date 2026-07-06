import { Controller, Get, HttpException, HttpStatus, Post } from '@nestjs/common';

@Controller('cats')
export class CatsController {
    @Get()
    findAll(): string {
        return "This action returns all cats"
    }
    // TO THROW exception
    // async findAll() {
    //     throw new HttpException('Forbidden', HttpStatus.FORBIDDEN);
    // }
    @Post()
    createCat(): string {
        return "A new cat added"
    }
}
