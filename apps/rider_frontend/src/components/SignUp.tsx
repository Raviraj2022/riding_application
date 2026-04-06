import { useState } from "react";
import { useDispatch } from "react-redux";
import { signup } from "../features/auth/authAPI";
import { setAuth } from "../features/auth/authSlice";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function SignUp() {
  const dispatch = useDispatch();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const handleSubmit = async () => {
    const res = await signup(form);

    dispatch(setAuth(res));
  };

  return (
    <div className="p-6 max-w-sm mx-auto">
      <Input
        placeholder="Name"
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />
      <Input
        placeholder="Email"
        className="mt-2"
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />
      <Input
        type="password"
        placeholder="Password"
        className="mt-2"
        onChange={(e) => setForm({ ...form, password: e.target.value })}
      />

      <Button className="mt-4 w-full" onClick={handleSubmit}>
        Sign Up
      </Button>
    </div>
  );
}