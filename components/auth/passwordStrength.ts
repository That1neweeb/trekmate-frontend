export type PasswordStrength = 0 | 1 | 2 | 3;

const MIN_PASSWORD_LENGTH = 8;

export function getPasswordStrength(password: string): PasswordStrength {
    // An empty password keeps the bar at its neutral state.
    if (!password) {
        return 0;
    }

    // Short passwords are weak even when they already contain punctuation.
    if (password.length < MIN_PASSWORD_LENGTH) {
        return 1;
    }

    // Require a non-whitespace, non-alphanumeric character for full strength.
    if (!/[^A-Za-z0-9\s]/.test(password)) {
        return 2;
    }

    return 3;
}
