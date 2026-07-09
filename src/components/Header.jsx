import {useNavigate} from "react-router-dom";
import { PenLine } from "lucide-react";

const Header = () => {
    const navigate = useNavigate()
    return (
        <header
            className={"fixed top-0 z-10 w-full border-b border-slate-200/80 bg-white/85 shadow-sm shadow-slate-200/60 backdrop-blur-xl"}>
            <div className={"mx-auto flex h-16 max-w-6xl items-center justify-between px-5"}>
                <button
                    onClick={() => navigate("/")}
                    className={"flex cursor-pointer items-center gap-3 text-left"}
                >
                    <span className={"flex size-9 items-center justify-center rounded-lg bg-slate-950 text-sm font-black text-white shadow-sm"}>
                        G
                    </span>
                    <span>
                        <span className={"block text-base font-black text-slate-950"}>GBSW Board</span>
                        <span className={"block text-xs font-medium text-slate-500"}>student community</span>
                    </span>
                </button>
                <button
                    onClick={() => navigate("/boards/new")}
                    className={"inline-flex h-10 items-center gap-2 rounded-lg bg-slate-950 px-4 text-sm font-bold text-white shadow-sm shadow-slate-300 transition hover:-translate-y-0.5 hover:bg-teal-600"}
                >
                    <PenLine size={16} />
                    새 글
                </button>
            </div>
        </header>
    )
}

export default Header
