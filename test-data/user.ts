function required(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(
      `Missing required environment variable: ${name}. ` +
        'Copy .env.example to .env and fill in your ParaBank credentials.'
    );
  }
  return value;
}

export const parabankUser = {
  username: required('PARABANK_USERNAME'),
  password: required('PARABANK_PASSWORD'),
};