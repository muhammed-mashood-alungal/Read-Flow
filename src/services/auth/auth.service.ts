import { ICreateUser, IUser, IUserResponse } from "../../types/user.types";
import { IAuthService } from "./auth.interface.service";
import { StatusCodes } from "http-status-codes";
import { createHttpsError } from "../../utils/http-error.util";
import { comparePassword, hashPassword } from "../../utils/bcrypt.util";
import { generateToken } from "../../utils/token.util";
import { User } from "../../models/user.model";
import { ERROR_RESPONSES } from "../../contants/error-response.constant";
import { mapUserResponse } from "../../mappers/user.mapper";

export class AuthService implements IAuthService {
  async signup(
    user: ICreateUser
  ): Promise<{ token: string; user: IUserResponse }> {
    const isUserExists = await User.findOne({ email: user.email });
    if (isUserExists)
      throw createHttpsError(
        StatusCodes.CONFLICT,
        ERROR_RESPONSES.USER_ALREADY_EXISTS
      );

    const hashedPassword = await hashPassword(user.password);
    const newUser = await User.create({ ...user, password: hashedPassword });

    const token = generateToken({
      id: newUser._id as string,
      role: newUser.role,
    });
    return { token, user: mapUserResponse(newUser as IUser) };
  }

  async signin(
    email: string,
    password: string
  ): Promise<{ token: string; user: IUserResponse }> {
    const user = await User.findOne({ email });
    if (!user)
      throw createHttpsError(
        StatusCodes.UNAUTHORIZED,
        ERROR_RESPONSES.INVALID_CREDENTIALS
      );

    const isPasswordValid = await comparePassword(password, user.password);
    if (!isPasswordValid)
      throw createHttpsError(
        StatusCodes.UNAUTHORIZED,
        ERROR_RESPONSES.INVALID_CREDENTIALS
      );

    if (user.isDeleted) {
      throw createHttpsError(
        StatusCodes.UNAUTHORIZED,
        ERROR_RESPONSES.ACCOUNT_BANNED
      );
    }

    const token = generateToken({
      id: user._id as string,
      role: user.role,
    });
    return { token, user: mapUserResponse(user as IUser) };
  }
}
