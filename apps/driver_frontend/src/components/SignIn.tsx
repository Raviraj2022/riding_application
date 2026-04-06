import { useState } from "react";
import { useDispatch } from "react-redux";
import { signin } from "../features/auth/authAPI";
import { setAuth } from "../features/auth/authSlice";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function SignIn() {
  const dispatch = useDispatch();

  const [form, setForm] = useState({
    email: "",
    password: ""
  });
// console.log(form)
  const handleSubmit = async () => {
    const res = await signin(form);
  
  // Pass res.user instead of the whole res
  // console.log(res)
  if (res.user) {
    dispatch(setAuth(res.user)); 
  }
  };

  return (
    <div className="p-6 max-w-sm mx-auto">
      <Input
        placeholder="Email"
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />
      <Input
        type="password"
        placeholder="Password"
        className="mt-2"
        onChange={(e) => setForm({ ...form, password: e.target.value })}
      />

      <Button className="mt-4 w-full" onClick={handleSubmit}>
        Sign In
      </Button>
    </div>
  );
}