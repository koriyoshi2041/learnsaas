import { describe, it, expect } from 'vitest'
import {
  AppError,
  ValidationError,
  UnauthorizedError,
  ForbiddenError,
  NotFoundError,
  ConflictError,
  RateLimitError,
} from '@/lib/errors'

describe('AppError', () => {
  it('instantiates with a custom message', () => {
    const error = new AppError('something broke')
    expect(error.message).toBe('something broke')
  })

  it('defaults statusCode to 500', () => {
    const error = new AppError('internal')
    expect(error.statusCode).toBe(500)
  })

  it('accepts a custom statusCode', () => {
    const error = new AppError('custom', 418)
    expect(error.statusCode).toBe(418)
  })

  it('defaults isOperational to true', () => {
    const error = new AppError('op')
    expect(error.isOperational).toBe(true)
  })

  it('accepts isOperational as false', () => {
    const error = new AppError('fatal', 500, false)
    expect(error.isOperational).toBe(false)
  })

  it('is an instance of Error', () => {
    const error = new AppError('err')
    expect(error).toBeInstanceOf(Error)
  })

  it('is an instance of AppError', () => {
    const error = new AppError('err')
    expect(error).toBeInstanceOf(AppError)
  })
})

describe('ValidationError', () => {
  it('instantiates with a message', () => {
    const error = new ValidationError('invalid input')
    expect(error.message).toBe('invalid input')
  })

  it('has statusCode 400', () => {
    const error = new ValidationError('bad')
    expect(error.statusCode).toBe(400)
  })

  it('is an instance of AppError', () => {
    const error = new ValidationError('bad')
    expect(error).toBeInstanceOf(AppError)
  })

  it('is an instance of Error', () => {
    const error = new ValidationError('bad')
    expect(error).toBeInstanceOf(Error)
  })
})

describe('UnauthorizedError', () => {
  it('uses default message when none provided', () => {
    const error = new UnauthorizedError()
    expect(error.message).toBe('Authentication required')
  })

  it('accepts a custom message', () => {
    const error = new UnauthorizedError('token expired')
    expect(error.message).toBe('token expired')
  })

  it('has statusCode 401', () => {
    const error = new UnauthorizedError()
    expect(error.statusCode).toBe(401)
  })

  it('is an instance of AppError', () => {
    const error = new UnauthorizedError()
    expect(error).toBeInstanceOf(AppError)
  })
})

describe('ForbiddenError', () => {
  it('uses default message when none provided', () => {
    const error = new ForbiddenError()
    expect(error.message).toBe('Insufficient permissions')
  })

  it('accepts a custom message', () => {
    const error = new ForbiddenError('admins only')
    expect(error.message).toBe('admins only')
  })

  it('has statusCode 403', () => {
    const error = new ForbiddenError()
    expect(error.statusCode).toBe(403)
  })

  it('is an instance of AppError', () => {
    const error = new ForbiddenError()
    expect(error).toBeInstanceOf(AppError)
  })
})

describe('NotFoundError', () => {
  it('uses default message when none provided', () => {
    const error = new NotFoundError()
    expect(error.message).toBe('Resource not found')
  })

  it('accepts a custom message', () => {
    const error = new NotFoundError('user not found')
    expect(error.message).toBe('user not found')
  })

  it('has statusCode 404', () => {
    const error = new NotFoundError()
    expect(error.statusCode).toBe(404)
  })

  it('is an instance of AppError', () => {
    const error = new NotFoundError()
    expect(error).toBeInstanceOf(AppError)
  })
})

describe('ConflictError', () => {
  it('uses default message when none provided', () => {
    const error = new ConflictError()
    expect(error.message).toBe('Resource already exists')
  })

  it('accepts a custom message', () => {
    const error = new ConflictError('duplicate email')
    expect(error.message).toBe('duplicate email')
  })

  it('has statusCode 409', () => {
    const error = new ConflictError()
    expect(error.statusCode).toBe(409)
  })

  it('is an instance of AppError', () => {
    const error = new ConflictError()
    expect(error).toBeInstanceOf(AppError)
  })
})

describe('RateLimitError', () => {
  it('uses default message when none provided', () => {
    const error = new RateLimitError()
    expect(error.message).toBe('Too many requests')
  })

  it('accepts a custom message', () => {
    const error = new RateLimitError('slow down')
    expect(error.message).toBe('slow down')
  })

  it('has statusCode 429', () => {
    const error = new RateLimitError()
    expect(error.statusCode).toBe(429)
  })

  it('is an instance of AppError', () => {
    const error = new RateLimitError()
    expect(error).toBeInstanceOf(AppError)
  })
})
