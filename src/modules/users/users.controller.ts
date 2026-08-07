import { Controller, Get, HttpCode, HttpStatus, Param, ParseIntPipe, Post, Query, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import { AuthGuard } from '../../common/guards/auth.guard';

@Controller('users')
export class UsersController {

    constructor(private readonly usersService: UsersService) { }
    @UseGuards(AuthGuard)
    @Get()
    getUsers(@Query('country') country?: string) {

        if (country) {
            return `Country = ${country}`;
        }

        return this.usersService.getUsers();
    }

    @UseGuards(AuthGuard)
    @Get(':id')
    @HttpCode(HttpStatus.OK)
    findOne(@Param('id', ParseIntPipe) id: number) {
        return this.usersService.getUserById(id);
    }

    @UseGuards(AuthGuard)
    @Post()
    create() {
        return 'User Created';
    }


}
