import './index.css'
import { useState, useEffect } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { supabase } from './lib/supabase/client'
import Header from './components/Header'
import BoardListPage from './pages/BoardListPage'
import BoardCreatePage from './pages/BoardCreatePage'
import BoardEditPage from './pages/BoardEditPage'
import { LoginForm } from './components/login-form'
import { SignUpForm } from './components/sign-up-form'

export default function App() {
    const [boards, setBoards] = useState([]);
    const [loading, setLoading] = useState(true);
    const [session, setSession] = useState(null);

    async function getBoards() {
        const { data, error } = await supabase.from("tb_board").select("*");
        if(error) {
            console.error(error);
            return;
        }
        setBoards(data || []);
    }   

    useEffect(() => {
        if (session) {
            getBoards();
        }
    }, [session]);

    const handleDeleteBoard = (id) => {
        setBoards((prevBoards) => prevBoards.filter(board => board.id !== id));
    }

    const handleCreateBoard = (newBoard) => {
        setBoards((prevBoards) => {
            const nextId = prevBoards.length > 0 ? prevBoards[prevBoards.length - 1].id + 1 : 1;
            return [
                ...prevBoards,
                {
                    ...newBoard,
                    id: newBoard.id || nextId,
                    category: "일반",
                    createdAt: "2026.07.07",
                    views: 0,
                }
            ];
        });
    };

    const handleUpdateBoard = (newBoard) => {
        setBoards((prevBoards) =>
            prevBoards.map((board) =>
                board.id === newBoard.id ? {...board, ...newBoard} : board
            )
        );
    }

    useEffect(() => {
        supabase.auth.getSession().then(({data}) => {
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
    }, []);

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-[#f6f8fb] text-sm font-semibold text-slate-500">
                Loading...
            </div>
        );
    }

    if (!session) {
        return (
            <main className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top,#e0f2fe_0,#f8fafc_36%,#eef2f7_100%)] px-5 py-12">
                <div className="w-full max-w-md">
                    <Routes>
                        <Route path="/login" element={<LoginForm />} />
                        <Route path="/sign-up" element={<SignUpForm />} />
                        <Route path="*" element={<Navigate to="/login" replace />} />
                    </Routes>
                </div>
            </main>
        );
    }
    
    return (
        <>
            <Header/>
            <div className={"min-h-screen bg-[#f6f8fb] px-5 pb-16 pt-24 text-slate-900"}>
                <div className={"mx-auto flex w-full max-w-6xl"}>
                    <Routes>
                        <Route path="/" element={<BoardListPage boards={boards} onDelete={handleDeleteBoard}/>}/>
                        <Route
                            path="/boards/new"
                            element={<BoardCreatePage onCreate={handleCreateBoard}/>}
                        />
                        <Route
                            path="/boards/:id/edit"
                            element={<BoardEditPage boards={boards} onUpdate={handleUpdateBoard}/>}
                        />
                        <Route
                            path="/login"
                            element={<Navigate to='/' replace/>}
                        />
                        <Route 
                            path="*" 
                            element={<Navigate to="/" replace />} 
                        />
                    </Routes>
                </div>
            </div>
        </>
    )
}
