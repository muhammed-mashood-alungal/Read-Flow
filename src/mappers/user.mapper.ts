import { IUser, IUserResponse } from "../types/user.types";


export const mapUserResponse = (user: IUser): IUserResponse => {
  return {
    id: user._id.toString(),
    email: user.email,
    username: user.username,
    role: user.role,
    isDeleted: user.isDeleted,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  };
};
