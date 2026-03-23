export class UserNotFoundException extends Error {
    constructor(id: number) {
        super(`Usuário com id ${id} não encontrado`);
        this.name = 'UserNotFoundException';
        Object.setPrototypeOf(this, UserNotFoundException.prototype);
    }
}
