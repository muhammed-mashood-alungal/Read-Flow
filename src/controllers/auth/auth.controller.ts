import { NextFunction, Request, Response } from "express";
import { successResponse } from "../../utils/response.util";
import { IAuthController } from "./auth.interface.controller";
import { IAuthService } from "../../services/auth/auth.interface.service";
import { StatusCodes } from "http-status-codes";
import { SUCCESS_RESPONSES } from "../../contants/success-response.constants";

export class AuthController implements IAuthController {
  constructor(private _authServices: IAuthService) {}

  async signup(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { token, user } = await this._authServices.signup(req.body);
      successResponse(
        res,
        StatusCodes.CREATED,
        SUCCESS_RESPONSES.SIGNUP_SUCCESS,
        { token, user }
      );
    } catch (error) {
      next(error);
    }
  }

  async signin(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { token, user } = await this._authServices.signin(
        req.body.email,
        req.body.password
      );
      successResponse(res, StatusCodes.OK, SUCCESS_RESPONSES.SIGNIN_SUCCESS, {
        token,
        user,
      });
    } catch (error) {
      next(error);
    }
  }
}
