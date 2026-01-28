export class HttpException extends Error {
    public status: number;
    public message: string;

    constructor(status: number, message: string) {
        super(message);
        this.status = status;
        this.message = message;
    }
}

export class BadRequestException extends HttpException {
    constructor(message?: string){
        super(400, `Bad Request: ${message}` || "Bad Request");
    }
}

export class NotFoundException extends HttpException {
    constructor(message?: string){
        super(404, message || "Not Found");
    }
}

export class NotImplemented extends HttpException {
    constructor(message?: string){
        super(501, message || "Not Implemented");
    }
}