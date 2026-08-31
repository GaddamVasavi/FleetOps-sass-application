import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Link, useNavigate } from 'react-router-dom';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { authApi } from '../../api/authApi';
import { useAuthStore } from '../../stores/authStore';

const loginSchema = z.object({
  usernameOrEmail: z.string().min(1, 'Username or email is required'),
  password: z.string().min(1, 'Password is required'),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export const LoginPage: React.FC = () => {
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const login = useAuthStore((state) => state.login);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormValues) => {
    try {
      setIsLoading(true);
      setError(null);
      const res = await authApi.login(data);
      login(res.accessToken, res.refreshToken, {
        id: res.userId,
        tenantId: res.tenantId,
        username: res.username,
        email: res.email,
        fullName: res.fullName,
        roles: res.roles,
      });
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Invalid credentials or tenant account inactive.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <h3 className="text-xl font-bold text-slate-900 mb-6 text-center">Sign in to your account</h3>
      {error && (
        <div className="p-3 mb-4 rounded-lg bg-red-50 text-red-700 text-xs font-medium border border-red-200">
          {error}
        </div>
      )}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input
          label="Email or Username"
          placeholder="admin@fleetops.io"
          error={errors.usernameOrEmail?.message}
          {...register('usernameOrEmail')}
        />
        <Input
          label="Password"
          type="password"
          placeholder="��������"
          error={errors.password?.message}
          {...register('password')}
        />
        <div className="flex items-center justify-between text-xs">
          <label className="flex items-center text-slate-600">
            <input type="checkbox" className="rounded border-slate-300 text-blue-600 focus:ring-blue-500 mr-2" />
            Remember me
          </label>
          <a href="#" className="font-medium text-blue-600 hover:text-blue-500">Forgot password?</a>
        </div>
        <Button type="submit" className="w-full" isLoading={isLoading}>
          Sign in
        </Button>
      </form>
      <div className="mt-6 text-center text-xs text-slate-500">
        Need a new organization account?{' '}
        <Link to="/register" className="font-semibold text-blue-600 hover:text-blue-500">
          Register organization
        </Link>
      </div>
    </div>
  );
};
