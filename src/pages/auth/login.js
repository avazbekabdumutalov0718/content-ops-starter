import { AuthForm } from '../../components/masteryhub/components';

export default function LoginPage() {
    return (
        <AuthForm title="Login" submitLabel="Sign in">
            <input className="mh-input" placeholder="Email" type="email" />
            <input className="mh-input" placeholder="Password" type="password" />
        </AuthForm>
    );
}
