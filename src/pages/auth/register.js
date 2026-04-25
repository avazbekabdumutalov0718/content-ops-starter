import { AuthForm } from '../../components/masteryhub/components';

export default function RegisterPage() {
    return (
        <AuthForm title="Register" submitLabel="Create account">
            <input className="mh-input" placeholder="Full name" type="text" />
            <input className="mh-input" placeholder="Email" type="email" />
            <input className="mh-input" placeholder="Password" type="password" />
        </AuthForm>
    );
}
