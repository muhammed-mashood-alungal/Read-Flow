import { ICreateUser, IUserResponse } from "../../types/user.types";
import { JwtPayload } from "jsonwebtoken";

export interface IAuthService {
  signup(user: ICreateUser): Promise<{ token: string; user: IUserResponse }>;
  signin(
    email: string,
    password: string
  ): Promise<{ token: string; user: IUserResponse }>;
}
