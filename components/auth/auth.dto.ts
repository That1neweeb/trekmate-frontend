import {
    IsEmail,
    IsNotEmpty,
    IsString,
    Matches,
    MinLength,
    Validate,
    ValidatorConstraint,
    type ValidationArguments,
    type ValidatorConstraintInterface,
} from "class-validator";

@ValidatorConstraint({ name: "matchesPassword", async: false })
class MatchesPasswordConstraint implements ValidatorConstraintInterface {
    validate(value: unknown, args: ValidationArguments): boolean {
        const registerDto = args.object as RegisterDto;
        return typeof value === "string" && value === registerDto.password;
    }

    defaultMessage(): string {
        return "Passwords do not match.";
    }
}

export class LoginDto {
    @IsEmail({}, { message: "Enter a valid email address." })
    email!: string;

    @IsString()
    @IsNotEmpty({ message: "Enter your password." })
    password!: string;
}

export class RegisterDto {
    @IsString()
    @MinLength(3, { message: "Username must be at least 3 characters." })
    username!: string;

    @IsEmail({}, { message: "Enter a valid email address." })
    email!: string;

    @IsString()
    @MinLength(8, { message: "Password must be at least 8 characters." })
    @Matches(/[^A-Za-z0-9\s]/, {
        message: "Include at least one special character.",
    })
    password!: string;

    @IsString()
    @IsNotEmpty({ message: "Confirm your password." })
    @Validate(MatchesPasswordConstraint)
    confirmPassword!: string;
}

export class ForgotPasswordDto {
    @IsEmail({}, { message: "Enter a valid email address." })
    email!: string;
}
