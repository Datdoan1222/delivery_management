'use client';
import { login } from '@/actions/auth';
import { Alert, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormMessage } from '@/components/ui/form';
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from '@/components/ui/input-group';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import { LoginFormSchema, loginSchema } from '@/schemas/auth.schema';
import { LoginActionResponse } from '@/types/auth';
import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircle, Loader2, Lock, User } from 'lucide-react';
import { useState, useTransition } from 'react';
import { useForm } from 'react-hook-form';

export default function LoginForm({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  const [isPending, startTransition] = useTransition();
  const [state, setState] = useState<LoginActionResponse | null>(null);

  const form = useForm<LoginFormSchema>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: '',
      password: '',
    },
  });

  async function onSubmit(values: LoginFormSchema) {
    startTransition(async () => {
      const result = await login(values);
      setState(result);
    });
  }

  return (
    <div className={cn('flex flex-col gap-6', className)} {...props}>
      <Card className="border-none">
        <CardHeader className="space-y-2">
          <CardTitle className="text-2xl font-semibold text-slate-900">Đăng nhập</CardTitle>
          <CardDescription className="text-sm text-slate-600">
            Vui lòng nhập tên đăng nhập và mật khẩu để truy cập trang quản trị.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-4">
              {state?.success === false && (
                <Alert
                  variant="destructive"
                  className="border border-red-200 bg-red-50 text-red-600"
                >
                  <AlertCircle className="h-4 w-4" />
                  <AlertTitle className="text-sm font-medium">{state.message}</AlertTitle>
                </Alert>
              )}
              <FormField
                control={form.control}
                name="username"
                render={({ field }) => (
                  <FormItem>
                    <Label>Tên đăng nhập</Label>
                    <FormControl>
                      <InputGroup>
                        <InputGroupAddon>
                          <InputGroupText>
                            <User className="text-primary" />
                          </InputGroupText>
                        </InputGroupAddon>
                        <InputGroupInput
                          {...field}
                          id={field.name}
                          type="text"
                          autoComplete="username"
                          placeholder="Nhập tên đăng nhập"
                        />
                      </InputGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <Label>Mật khẩu</Label>
                    <FormControl>
                      <InputGroup>
                        <InputGroupAddon>
                          <InputGroupText>
                            <Lock className="text-primary" />
                          </InputGroupText>
                        </InputGroupAddon>
                        <InputGroupInput
                          {...field}
                          id={field.name}
                          type="password"
                          autoComplete="current-password"
                          placeholder="Nhập mật khẩu"
                        />
                      </InputGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button
                disabled={isPending}
                type="submit"
                className="w-full bg-primary text-primary-foreground shadow-primary/20 hover:bg-primary/90"
              >
                {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Đăng nhập
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
