import type { PasswordStrength as PasswordStrengthLevel } from "@/components/auth/passwordStrength";

type PasswordStrengthProps = {
    strength: PasswordStrengthLevel;
};

const strengthStyles = {
    0: { color: "bg-gray-400", label: "No password entered" },
    1: { color: "bg-red-500", label: "Weak" },
    2: { color: "bg-yellow-500", label: "Almost there" },
    3: { color: "bg-green-600", label: "Strong" },
} satisfies Record<PasswordStrengthLevel, { color: string; label: string }>;

export default function PasswordStrength({ strength }: PasswordStrengthProps) {
    const { color, label } = strengthStyles[strength];

    // Each score fills one third of the track; empty stays gray.
    const fillWidth = `${(strength / 3) * 100}%`;

    return (
        <div className="mt-1" aria-live="polite">
            <div
                className="h-2 overflow-hidden rounded-full bg-gray-300"
                role="progressbar"
                aria-label="Password strength"
                aria-valuemin={0}
                aria-valuemax={3}
                aria-valuenow={strength}
                aria-valuetext={label}
            >
                {strength > 0 && (
                    <div
                        className={`h-full rounded-full transition-all duration-200 ${color}`}
                        style={{ width: fillWidth }}
                    />
                )}
            </div>
            <p className="mt-1 text-xs text-gray-600">{label}</p>
        </div>
    );
}
