import type { Request, Response } from 'express';
import userService from '../services/user.Service.js';
import { ErrorCode, ErrorMessages } from '../util/ErrorCode.js';
import { JsonUtil } from '../util/JsonUtil.js';

async function createUser(req: Request, res: Response) {
  try {
    const userData = req.body;
    const result = await userService.createUser(userData);
    if (result?.status) {
      return res.status(201).json(JsonUtil.generateResponseEntity(true, result.errorCode!, result.message, result.content));
    } else {
      return res.status(400).json(JsonUtil.generateResponseEntity(false, result.errorCode!, result.message, null));
    }
  } catch (error) {
    return res.status(500).json(JsonUtil.generateResponseEntity(false, ErrorCode.UNIDENTIFIED_EXCEPTION, ErrorMessages[ErrorCode.UNIDENTIFIED_EXCEPTION], null));
  }
}


export default {
  createUser
};