
'use client';
import { Button, Input } from '@heroui/react'
import { GiPadlock } from 'react-icons/gi'
import { FaGoogle, FaApple } from 'react-icons/fa'
import { AuthCard } from '../AuthCard'
import { useForm } from 'react-hook-form'

import { loginSchema, TLoginSchema } from '@/lib/schemas/loginSchema'
import { zodResolver } from '@hookform/resolvers/zod';
import { registerSchema, TRegisterSchema } from '@/lib/schemas/registerSchema';

export default function RegisterForm() {

    const { register, handleSubmit, formState: { errors, isSubmitting, isValid } } = useForm<TRegisterSchema>({
      resolver: zodResolver(registerSchema),
      mode: 'onChange', // validate on change so `isValid` updates as the user types
    });

    const onSubmit = (data: TRegisterSchema) => {
      // This logs in the browser console when the form successfully submits
      console.log('RegisterForm submit:', data)
    }
  return (
    <AuthCard
      title="Welcome Back 💖"
      subtitle="Sign in to continue matching"
      icon={<GiPadlock size={26} />}
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        
        {/* Name */}
        <div className="flex flex-col gap-2">
          <Input
          className={errors.name && 'border-red-500'}
            type="text"
            placeholder="Your name"
            {...register('name')} 
          />
          {errors.name && (
            <span className="text-xs text-red-500">
              {errors.name.message}
            </span>
          )}
        </div>
        
         {/* Email */}
        <div className="flex flex-col gap-2">
          <Input
          className={errors.email && 'border-red-500'}
            type="email"
            placeholder="you@example.com"
            {...register('email')} 
          />
          {errors.email && (
            <span className="text-xs text-red-500">
              {errors.email.message}
            </span>
          )}
        </div>

        {/* Password */}
        <div className="flex flex-col gap-2">
          <Input
            type="password"
            className={errors.password && 'border-red-500'}
            placeholder="••••••••"
            {...register('password')}
          />
          {errors.password && (
            <span className="text-xs text-red-500">
              {errors.password.message}
            </span>
          )}
        </div>

        {/* Forgot */}
        <div className="text-right text-sm">
          <button
            type="button"
            className="opacity-70 hover:opacity-100 transition"
            
          >
            Forgot password?
          </button>
        </div>

        {/* CTA */}
        <Button
          type="submit"
          variant="primary"
          className="w-full h-11 text-base font-semibold rounded-xl
                     transition-transform hover:scale-[1.02] active:scale-[0.98]"
          isDisabled={isSubmitting || !isValid}
        >
          {isSubmitting ? 'Signing you in…' : 'Sign In'}
        </Button>

        {/* Divider */}
        <div className="flex items-center gap-3 my-4">
          <div className="flex-1 h-px opacity-20" />
          <span className="text-xs opacity-60">or continue with</span>
          <div className="flex-1 h-px opacity-20" />
        </div>

        {/* Social login */}
        <div className="grid grid-cols-2 gap-3">
          <Button
            variant="outline"
            className="flex gap-2 h-11 rounded-xl hover:scale-[1.02] transition"
          >
            <FaGoogle />
            Google
          </Button>

          <Button
            variant="outline"
            className="flex gap-2 h-11 rounded-xl hover:scale-[1.02] transition"
          >
            <FaApple />
            Apple
          </Button>
        </div>

        {/* Sign up */}
        <p className="text-center text-sm mt-6 opacity-80">
          New here?{' '}
          <span className="font-medium cursor-pointer hover:underline">
            Create an account
          </span>
        </p>
      </form>
    </AuthCard>
  )
}
