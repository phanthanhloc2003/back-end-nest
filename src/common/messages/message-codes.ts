export const MessageCodes = {
  // Internal Server Error (500)
  E0001: 'Internal server error',
  
  // Not Found (404)
  E0002: 'Resource not found',
  E0003: 'Product not found',
  E0004: 'User not found',
  
  // Bad Request (400)
  E0005: 'Bad request',
  E0006: 'Invalid input data',
  E0007: 'Validation failed',
  E0008: 'Missing required fields',
  
  // Unauthorized (401)
  E0009: 'Unauthorized',
  E0010: 'Authentication required',
  E0011: 'Invalid credentials',
  E0012: 'Token expired',
  
  // Forbidden (403)
  E0013: 'Forbidden',
  E0014: 'Access denied',
  E0015: 'Insufficient permissions',
  
  // Success messages
  S0001: 'Operation successful',
  S0002: 'Created successfully',
  S0003: 'Updated successfully',
  S0004: 'Deleted successfully',
  S0005: 'Retrieved successfully',
} as const;

export type MessageCode = keyof typeof MessageCodes;

export const getMessage = (code: MessageCode): string => {
  return MessageCodes[code];
};

