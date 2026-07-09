import { Navigate, Route, Routes } from "react-router-dom";
import BoardListPage from "./pages/BoardListPage.jsx";
import BoardCreatePage from "./pages/BoardCreatePage.jsx";
import BoardEditPage from "./pages/BoardEditPage.jsx";
import { useEffect, useState } from "react";
import Header from "./components/Header.jsx";
import { BoardContext } from "./hooks/useBoard.js";
import { createClient } from "@supabase/supabase-js";
import { LoginForm } from "./components/login-form.jsx";
import { SignUpForm } from "./components/sign-up-form.jsx";

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
);

export default function App() {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setLoading(false);
    });
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => {
      subscription.unsubscribe();
    };
  },[])

  return (
    <>
      <Routes>
        <Route path="/login" element={<LoginForm />} />
        <Route path="/sign-up" element={<SignUpForm />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </>
  );
}