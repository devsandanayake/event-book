import { cleanEnv, str, port } from 'envalid';
import dotenv from 'dotenv';

dotenv.config();

const env = cleanEnv(process.env, {
  PORT: port(),
  TOKEN_SECRET: str(),
  NODE_ENV: str({ default: 'development' }),
  MONGODB_URI: str({ default: 'mongodb+srv://dev:root%40123@mernapp.zwstxds.mongodb.net/stadiumapp?retryWrites=true&w=majority&appName=mernApp' }),
  JWT_SECRET: str(),
});

export default env;