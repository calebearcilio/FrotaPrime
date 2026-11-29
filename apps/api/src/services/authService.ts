import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import {
  AuthLoginData,
  AuthResponse,
  AuthSignupData,
  TokenPayload,
} from "@frota-prime/contracts";
import { EmailAlreadyExistsError } from "../errors/auth/EmailAlreadyExistsError";
import { InvalidCredentialsError } from "../errors/auth/InvalidCredentialsError";
import { PasswordsNotMatchError } from "../errors/auth/PasswordsNotMatchError";
import { prisma } from "../repository/prisma";

const JWT_SECRET = process.env.JWT_SECRET!;

class AuthService {
  private generateToken(id: number, email: string): string {
    return jwt.sign({ id, email } as TokenPayload, JWT_SECRET, {
      expiresIn: "1d",
    });
  }

  async login(authData: AuthLoginData): Promise<AuthResponse> {
    const userData = await prisma.user.findUnique({
      where: {
        email: authData.email,
      },
    });

    if (!userData) {
      throw new InvalidCredentialsError();
    }

    const passwordIsValid = await bcrypt.compare(
      authData.password,
      userData.password,
    );

    if (!passwordIsValid) {
      throw new InvalidCredentialsError();
    }

    const token = this.generateToken(userData.id, userData.email);

    const user: AuthResponse = {
      data: {
        id: userData.id,
        name: userData.name,
        email: userData.email,
        createdAt: userData.createdAt.toISOString(),
      },
      token: token,
      message: "Login realizado com sucesso",
    };

    return user;
  }

  async signup(authData: AuthSignupData): Promise<AuthResponse> {
    const existingUser = await prisma.user.findUnique({
      where: { email: authData.email },
    });

    if (existingUser) {
      throw new EmailAlreadyExistsError();
    }

    if (authData.password !== authData.confirmPassword) {
      throw new PasswordsNotMatchError();
    }

    const passwordHash = await bcrypt.hash(authData.password, 10);

    const userData = await prisma.user.create({
      data: {
        name: authData.name,
        email: authData.email,
        password: passwordHash,
      },
    });

    const token = this.generateToken(userData.id, userData.email);

    const response: AuthResponse = {
      data: {
        id: userData.id,
        name: userData.name,
        email: userData.email,
        createdAt: userData.createdAt.toISOString(),
      },
      token: token,
      message: "Cadastro realizado com sucesso",
    };

    return response;
  }
}

export default new AuthService();
