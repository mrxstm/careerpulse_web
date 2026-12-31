import { IsBoolean, IsEmail, IsNotEmpty, MinLength } from "class-validator";

export class LoginSchema {
  @IsEmail({}, { message: "Enter a valid email address" })
  @IsNotEmpty({ message: "Email is required" })
  email!: string;

  @MinLength(8, { message: "Password must be at least 8 characters" })
  @IsNotEmpty({ message: "Password is required" })
  password!: string;

  @IsBoolean()
  remember!: boolean;
}