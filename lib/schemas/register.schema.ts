import {
  Equals, IsEmail, IsNotEmpty, Matches, MinLength,
  registerDecorator, type ValidationArguments, type ValidationOptions,
} from "class-validator";

function Match(other: string, options?: ValidationOptions) {
  return (target: object, propertyName: string) => {
    registerDecorator({
      name: "match",
      target: target.constructor,
      propertyName,
      options,
      validator: {
        validate: (value: unknown, args: ValidationArguments) =>
          value === (args.object as Record<string, unknown>)[other],
      },
    });
  };
}

export class RegisterSchema {
  @MinLength(3, { message: "Name must be at least 3 characters" })
  @IsNotEmpty({ message: "Full name is required" })
  fullName!: string;

  @IsEmail({}, { message: "Enter a valid email address" })
  @IsNotEmpty({ message: "Email is required" })
  email!: string;

  @Matches(/^(?=.*[A-Za-z])(?=.*\d)/, { message: "Use at least one letter and one number" })
  @MinLength(8, { message: "Password must be at least 8 characters" })
  @IsNotEmpty({ message: "Password is required" })
  password!: string;

  @Match("password", { message: "Passwords do not match" })
  @IsNotEmpty({ message: "Please confirm your password" })
  confirmPassword!: string;

  @Equals(true, { message: "You must accept the terms" })
  terms!: boolean;
}