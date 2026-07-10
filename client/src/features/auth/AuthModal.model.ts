export type AuthModalProps = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
};

export type AuthForm = {
    login: string;
    email: string;
    identifier: string;
    password: string;
};