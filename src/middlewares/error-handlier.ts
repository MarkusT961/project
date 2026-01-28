import { NextFunction, Request, Response } from 'express';
import { HttpException } from '../errors/http-error';
export function errorMiddleware(error: HttpException, request: Request, response: Response, next: NextFunction) {
  const status = error.status || 500;
  const message = error.message || 'Something went wrong';

  console.error(`Response: ${message}`,status)
  response
    .status(status)
    .send({
      message,
      status,
    });
}