import User from "../models/user.js";
import {ServiceResponse} from "../util/ServiceResponseModel.js";
import {ErrorCode, ErrorMessages} from "../util/ErrorCode.js";

export async function createUser(userData: any) {
    try {
        const user = new User(userData);
        await user.save();
        return ServiceResponse.success(user, ErrorCode.SUCCESS, ErrorMessages[ErrorCode.SUCCESS]);
    } catch (error) {
        return ServiceResponse.error(ErrorCode.VALIDATION_ERROR, ErrorMessages[ErrorCode.VALIDATION_ERROR]);
    }
}

export default {
    createUser
};

