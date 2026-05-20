import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { signupSchema } from '../lib/authSchemas';
import { ROUTES } from '../constants/routes';
import { PrimaryButton, TextField } from '../components/ui/FormControls';

export default function SignupPage() {
  const navigate = useNavigate();
  const { signup } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
  });

  async function onSubmit(values) {
    try {
      await signup(values);
      toast.success('Account created. You are all set!');
      navigate(ROUTES.dashboard, { replace: true });
    } catch (err) {
      const data = err.response?.data;
      const firstDetail =
        Array.isArray(data?.details) && data.details[0]
          ? `${data.details[0].path || 'field'}: ${data.details[0].msg || data.details[0].message || 'Invalid'}`
          : null;
      const message =
        data?.message ||
        firstDetail ||
        'Could not create your account. Try a different email.';
      toast.error(message);
    }
  }

  return (
    <div className="rounded-2xl border border-white/10 bg-white/95 p-8 shadow-2xl shadow-slate-900/20 ring-1 ring-slate-200/60 backdrop-blur">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">Create account</h1>
        <p className="mt-2 text-sm text-slate-600">
          Already have access?{' '}
          <Link
            to={ROUTES.login}
            className="font-semibold text-indigo-600 hover:text-indigo-500"
          >
            Sign in
          </Link>
        </p>
      </div>
      <form className="space-y-5" onSubmit={handleSubmit(onSubmit)} noValidate>
        <TextField
          id="name"
          label="Full name"
          autoComplete="name"
          error={errors.name?.message}
          registration={register('name')}
          disabled={isSubmitting}
        />
        <TextField
          id="email"
          label="Work email"
          type="email"
          autoComplete="email"
          error={errors.email?.message}
          registration={register('email')}
          disabled={isSubmitting}
        />
        <TextField
          id="password"
          label="Password"
          type="password"
          autoComplete="new-password"
          error={errors.password?.message}
          registration={register('password')}
          disabled={isSubmitting}
        />
        <p className="text-xs text-slate-500">
          Use at least 8 characters with a letter and a number.
        </p>
        <TextField
          id="confirmPassword"
          label="Confirm password"
          type="password"
          autoComplete="new-password"
          error={errors.confirmPassword?.message}
          registration={register('confirmPassword')}
          disabled={isSubmitting}
        />
        <PrimaryButton loading={isSubmitting}>Create account</PrimaryButton>
      </form>
    </div>
  );
}
