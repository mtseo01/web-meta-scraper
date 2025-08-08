import { Request, Response, NextFunction } from 'express';
import { logger } from '../utils/logger';

export const notFound = (req: Request, res: Response, next: NextFunction) => {
  const error = new Error(`Not Found - ${req.originalUrl}`);
  logger.warn(`404 - ${req.method} ${req.originalUrl} - ${req.ip}`); // 이 줄 추가
  res.status(404);
  next(error);
};

// errorHandler
export const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;

  logger.error(
    `${statusCode} - ${err.message} - ${req.method} ${req.originalUrl} - ${req.ip}`
  );
  logger.error(err.stack);

  res.status(statusCode).json({
    message: err.message,
    stack: process.env.NODE_ENV === 'production' ? null : err.stack,
  });
};
