import { AuthForm } from '../../components/masteryhub/components';

export default function ForgotPasswordPage() {
    return (
        <AuthForm title="Forgot Password" submitLabel="Send reset link">
            <input className="mh-input" placeholder="Email" type="email" />
        </AuthForm>
    );
}
