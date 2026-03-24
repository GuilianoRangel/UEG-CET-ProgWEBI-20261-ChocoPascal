import {
    ExceptionFilter,
    Catch,
    ArgumentsHost,
    HttpStatus,
    Logger,
} from '@nestjs/common';
import { Request, Response } from 'express';
import { UserNotFoundException } from '../../modules/users/domain/user-not-found.exception';
import { EmailAlreadyExistsException } from '../../modules/users/domain/email-already-exists.exception';

export interface ErrorDetail {
    field?: string;
    code: string;
    description: string;
}

export interface ErrorResponse {
    status: number;
    message: string;
    error: string;
    detail: ErrorDetail[];
}

@Catch()
export class AppExceptionFilter implements ExceptionFilter {
    private readonly logger = new Logger(AppExceptionFilter.name);

    catch(exception: unknown, host: ArgumentsHost): void {
        const ctx = host.switchToHttp();
        const response = ctx.getResponse<Response>();
        const request = ctx.getRequest<Request>();

        const errorResponse = this.resolveException(exception);

        this.logger.error(
            `${request.method} ${request.url} → ${errorResponse.status}`,
            exception instanceof Error ? exception.stack : String(exception),
        );

        response.status(errorResponse.status).json(errorResponse);
    }

    // -------------------------------------------------------------------------
    // Handlers por tipo de exceção
    // -------------------------------------------------------------------------

    private handleUserNotFound(exception: UserNotFoundException): ErrorResponse {
        return {
            status: HttpStatus.NOT_FOUND,
            message: 'Recurso não encontrado',
            error: 'USER_NOT_FOUND',
            detail: [
                {
                    field: 'id',
                    code: 'USER_NOT_FOUND',
                    description: exception.message,
                },
            ],
        };
    }

    private handleEmailAlreadyExists(exception: EmailAlreadyExistsException): ErrorResponse {
        const msg =
            typeof exception.getResponse() === 'string'
                ? (exception.getResponse() as string)
                : exception.message;

        return {
            status: HttpStatus.BAD_REQUEST,
            message: 'Dados inválidos',
            error: 'EMAIL_ALREADY_EXISTS',
            detail: [
                {
                    field: 'email',
                    code: 'EMAIL_ALREADY_EXISTS',
                    description: msg,
                },
            ],
        };
    }

    private handleUnknown(exception: unknown): ErrorResponse {
        const message =
            exception instanceof Error ? exception.message : 'Erro interno do servidor';

        return {
            status: HttpStatus.INTERNAL_SERVER_ERROR,
            message: 'Erro interno do servidor',
            error: 'INTERNAL_SERVER_ERROR',
            detail: [
                {
                    code: 'INTERNAL_SERVER_ERROR',
                    description: message,
                },
            ],
        };
    }

    // -------------------------------------------------------------------------
    // Roteador central
    // -------------------------------------------------------------------------

    private resolveException(exception: unknown): ErrorResponse {
        if (exception instanceof UserNotFoundException) {
            return this.handleUserNotFound(exception);
        }

        if (exception instanceof EmailAlreadyExistsException) {
            return this.handleEmailAlreadyExists(exception);
        }

        return this.handleUnknown(exception);
    }
}
