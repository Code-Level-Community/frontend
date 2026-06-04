export type PasswordRule = {
    label: string;
    met: boolean;
};

export type PasswordStrength = {
    score: number;
    label: string;
    color: string;
    rules: PasswordRule[];
};

export function checkPasswordStrength(password: string): PasswordStrength {
    const rules: PasswordRule[] = [
        { label: 'Mínimo 8 caracteres',         met: password.length >= 8 },
        { label: 'Letra maiúscula (A-Z)',        met: /[A-Z]/.test(password) },
        { label: 'Letra minúscula (a-z)',        met: /[a-z]/.test(password) },
        { label: 'Número (0-9)',                 met: /[0-9]/.test(password) },
        { label: 'Caractere especial (!@#...)',  met: /[!@#$%^&*()\-_=+\[\]{}|;'",.<>?/\\]/.test(password) },
    ];

    const score = rules.filter(r => r.met).length;

    const levels = [
        { label: 'Muito fraca', color: 'bg-red-500'    },
        { label: 'Fraca',       color: 'bg-orange-500' },
        { label: 'Razoável',    color: 'bg-yellow-500' },
        { label: 'Boa',         color: 'bg-blue-500'   },
        { label: 'Forte',       color: 'bg-green-500'  },
    ];

    const level = score === 0 ? levels[0] : levels[score - 1];

    return { score, label: level.label, color: level.color, rules };
}

export const isPasswordStrong = (password: string): boolean =>
    checkPasswordStrength(password).score === 5;
