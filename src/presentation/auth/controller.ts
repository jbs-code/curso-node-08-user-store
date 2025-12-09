import { CustomError, LoginUserDto } from "../../domain";
import { Request, Response } from "express";

import { AuthService } from "../services/auth.service";
import { RegisterUserDto } from "../../domain/dtos/auth/register-user.dto";

export class AuthController {
  constructor(public readonly authService: AuthService) {}

  private handleError = (error: unknown, res: Response) => {
    if (error instanceof CustomError) {
      return res.status(error.statusCode).json({ error: error.message });
    }

    return res.status(500).json({ error: "Internal server error" });
  };

  registerUser = (req: Request, res: Response) => {
    const { name, email, password } = req.body;
    const [error, registerDto] = RegisterUserDto.create({
      name,
      email,
      password,
    });

    if (error) return res.status(400).json({ error });

    this.authService
      .registerUser(registerDto!)
      .then((user) => res.json(user))
      .catch((error) => this.handleError(error, res));
  };

  loginUser = (req: Request, res: Response) => {
    const { email, password } = req.body;
    const [error, loginDto] = LoginUserDto.create({ email, password });

    if (error) return res.status(400).json({ error });

    this.authService
      .loginUser(loginDto!)
      .then((user) => res.json(user))
      .catch((error) => this.handleError(error, res));
  };
  validateEmail = (req: Request, res: Response) => {
    const { token } = req.params;

    this.authService
      .validateEmail(token)
      .then(() => res.json("Email Validated"))
      .catch((error) => this.handleError(error, res));
  };
}
