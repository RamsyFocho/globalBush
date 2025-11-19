declare module 'basicauth' {
  interface BasicAuthCredentials {
    name: string;
    pass: string;
  }

  export default function basicauth(
    req: import('http').IncomingMessage
  ): BasicAuthCredentials | undefined;
}
