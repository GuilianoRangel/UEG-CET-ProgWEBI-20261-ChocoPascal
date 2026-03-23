import { BadRequestException } from '@nestjs/common';

export class EmailAlreadyExistsException extends BadRequestException {
    constructor(email: string) {
        super(`E-mail '${email}' já está cadastrado`);
    }
}
