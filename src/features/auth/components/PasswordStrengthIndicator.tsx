import { Check, X } from "lucide-react";
import { checkPasswordStrength } from "../utils/passwordStrength";

interface PasswordStrengthIndicatorProps {
    password: string;
}

export const PasswordStrengthIndicator = ({ password }: PasswordStrengthIndicatorProps) => {
    if (password.length === 0) return null;

    const { score, label, color, rules } = checkPasswordStrength(password);

    return (
        <div className="mt-2 space-y-2">
            {/* Barras de força */}
            <div className="flex gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                    <div
                        key={i}
                        className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${
                            i < score ? color : "bg-muted"
                        }`}
                    />
                ))}
            </div>

            {/* Label */}
            <p className="text-xs text-muted-foreground">
                Força:{" "}
                <span className={`font-medium ${
                    score <= 1 ? "text-red-500" :
                    score === 2 ? "text-orange-500" :
                    score === 3 ? "text-yellow-600" :
                    score === 4 ? "text-blue-500" :
                    "text-green-500"
                }`}>
                    {label}
                </span>
            </p>

            {/* Requisitos */}
            <ul className="space-y-1">
                {rules.map((rule) => (
                    <li key={rule.label} className="flex items-center gap-1.5 text-xs">
                        {rule.met ? (
                            <Check className="w-3.5 h-3.5 text-green-500 shrink-0" />
                        ) : (
                            <X className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
                        )}
                        <span className={rule.met ? "text-foreground" : "text-muted-foreground"}>
                            {rule.label}
                        </span>
                    </li>
                ))}
            </ul>
        </div>
    );
};
