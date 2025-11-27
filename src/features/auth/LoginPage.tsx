import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLoginMutation } from "./mutations";
import { useAppDispatch } from "../../store";
import { loginSuccess } from "./slice";
import { useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";
import { Button, Input, Checkbox, FormError } from "../../components/ui";
import { useToast } from "../../components/ToastProvider";
import { loginSchema, type LoginForm } from "./validation";

type FormValues = LoginForm;

export default function LoginPage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation() as any;
  const [remember, setRemember] = useState(true);
  const { showToast } = useToast();
  const form = useForm<FormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { username: "", password: "" },
  });

  const mutation = useLoginMutation();
  const onSubmit = (values: FormValues) =>
    mutation.mutate(values, {
      onSuccess: (data) => {
        dispatch(loginSuccess({ user: data.user, accessToken: data.access_token }));
        if (remember) {
          localStorage.setItem("accessToken", data.access_token);
          localStorage.setItem("authUser", JSON.stringify(data.user));
        }
        const redirectTo =
          data.user.role === "OFFICER" ? "/clients" : `/profile/${data.user.id}`;
        const from = location.state?.from?.pathname as string | undefined;
        navigate(from ?? redirectTo, { replace: true });
        showToast({ type: "success", message: "Logged in successfully" });
      },
    });

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-full max-w-md bg-white rounded-lg shadow-md p-6">
        <h1 className="text-2xl font-bold text-center text-gray-800">Login to Your Account</h1>
        <form onSubmit={form.handleSubmit(onSubmit)} className="mt-6">
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-600">Username</label>
            <Input
              type="text"
              placeholder="Enter your username"
              className="w-full px-4 py-2 mt-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
              {...form.register("username")}
            />
            <FormError error={form.formState.errors.username?.message} />
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-600">Password</label>
            <Input
              type="password"
              placeholder="Enter your password"
              className="w-full px-4 py-2 mt-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
              {...form.register("password")}
            />
            <FormError error={form.formState.errors.password?.message} />
          </div>
          <div className="flex items-center justify-between mb-4">
            <Checkbox
              checked={remember}
              onChange={(e) => setRemember(e.currentTarget.checked)}
            >
              <span className="ml-2 text-sm text-gray-600">Remember me</span>
            </Checkbox>
            <button
              type="button"
              className="text-sm text-blue-600 hover:underline"
            >
              Forgot password?
            </button>
          </div>
          {mutation.isError && <FormError error="Invalid credentials" />}
          <Button
            type="submit"
            disabled={mutation.isPending}
            className="w-full px-4 py-2 text-white bg-blue-600 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 justify-center mt-1"
          >
            {mutation.isPending ? "Logging in..." : "Login"}
          </Button>
        </form>
        <p className="mt-4 text-sm text-center text-gray-600">
          Don't have an account?{" "}
          <span className="text-blue-600 hover:underline cursor-pointer">Sign up</span>
        </p>
        <div className="mt-4 text-xs text-center text-gray-500">
          Demo users: uservip01/ UserPass123! (USER), officer01/ OfficerPass123! (OFFICER)
        </div>
      </div>
    </div>
  );
}
