import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Link, useNavigate } from 'react-router-dom';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { authApi } from '../../api/authApi';
import { useAuthStore } from '../../stores/authStore';

const registerSchema = z.object({
  organizationName: z.string().min(2, 'Organization name is required'),
  slug: z.string().min(2, 'Tenant slug is required'),
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  email: z.string().email('Invalid email address'),
  username: z.string().min(3, 'Username must be at least 3 characters'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
});

type RegisterFormValues = z.infer<typeof registerSchema>;

export const RegisterPage: React.FC = () => {
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const login = useAuthStore((state) => state.login);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data: RegisterFormValues) => {
    try {
      setIsLoading(true);
      setError(null);
      const res = await authApi.register(data);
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
      setError(err.response?.data?.message || 'Registration failed. Please verify fields.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <h3 className="text-xl font-bold text-slate-900 mb-6 text-center">Register New Tenant</h3>
      {error && (
        <div className="p-3 mb-4 rounded-lg bg-red-50 text-red-700 text-xs font-medium border border-red-200">
          {error}
        </div>
      )}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
        <Input
          label="Organization Name"
          placeholder="Global Logistics Corp"
          error={errors.organizationName?.message}
          {...register('organizationName')}
        />
        <Input
          label="Tenant Identifier (Slug)"
          placeholder="global-logistics"
          error={errors.slug?.message}
          {...register('slug')}
        />
        <div className="grid grid-cols-2 gap-2">
          <Input label="First Name" placeholder="John" error={errors.firstName?.message} {...register('firstName')} />
          <Input label="Last Name" placeholder="Doe" error={errors.lastName?.message} {...register('lastName')} />
        </div>
        <Input label="Email" type="email" placeholder="admin@globallogistics.com" error={errors.email?.message} {...register('email')} />
        <Input label="Username" placeholder="johndoe" error={errors.username?.message} {...register('username')} />
        <Input label="Password" type="password" placeholder="��������" error={errors.password?.message} {...register('password')} />

        <Button type="submit" className="w-full mt-4" isLoading={isLoading}>
          Create Organization &amp; Account
        </Button>
      </form>
      <div className="mt-4 text-center text-xs text-slate-500">
        Already registered?{' '}
        <Link to="/login" className="font-semibold text-blue-600 hover:text-blue-500">
          Sign in
        </Link>
      </div>
    </div>
  );
};
