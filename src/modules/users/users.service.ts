import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class UsersService {

    getUsers(){
        return [1,2,3]
    }

    getUserById(id: number){

        const user = this.getUsers().find(u => u === id);
        if(!user){
            throw new NotFoundException(
            `User with ID ${id} not found`
        );
        }
        return {id,name:'John Doe'}
    }
}
