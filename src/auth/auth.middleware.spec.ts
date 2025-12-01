import { AuthMiddleware } from './auth.middleware';

describe('AuthMiddleware', () => {
  it('should be defined', () => {
    const mockAuthService = {} as any;
    expect(new AuthMiddleware(mockAuthService)).toBeDefined();
  });
});
