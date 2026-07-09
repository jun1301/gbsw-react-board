import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase/client";
import { ArrowLeft, Send } from "lucide-react";

const BoardCreatePage = ({ onCreate }) => {
    const titleRef = useRef();
    const contentRef = useRef();
    const authorRef = useRef();
    const navigate = useNavigate();

    const onCreateBtnClick = async () => {
        const title = titleRef.current.value;
        const content = contentRef.current.value;
        const author = authorRef.current.value;

        const {
            data: { user }
        } = await supabase.auth.getUser();
        const newBoard = {
            title,
            content,
            user_id: user.id,

        };
        const res = await supabase.from("tb_board").insert(newBoard);
        console.log(res);
        onCreate({ title, content, author });
        navigate("/")
    }
    return (<div className={"mx-auto w-full max-w-3xl"}>
        <div className={"mb-6"}>
            <button
                onClick={() => navigate("/")}
                className={"mb-5 inline-flex h-9 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-sm font-bold text-slate-600 shadow-sm transition hover:bg-slate-50"}
            >
                <ArrowLeft size={16} />
                목록
            </button>
            <span className={"text-sm font-bold text-teal-700"}>Create Post</span>
            <h1 className={"mt-2 text-3xl font-black tracking-tight text-slate-950"}>새 게시글 작성</h1>
            <p className={"mt-2 text-sm leading-6 text-slate-500"}>공유하고 싶은 내용을 깔끔하게 작성해보세요.</p>
        </div>
        <form className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/80">
            <div className={"flex flex-col gap-5"}>
                <label className={"flex flex-col gap-2 text-sm font-bold text-slate-700"}>
                    제목
                    <input
                        className={"h-12 rounded-xl border border-slate-200 bg-slate-50 px-4 text-slate-900 outline-none transition placeholder:text-slate-300 focus:border-teal-400 focus:bg-white focus:ring-4 focus:ring-teal-100"}
                        placeholder={"제목을 입력하세요."}
                        ref={titleRef}
                    />
                </label>
                <label className={"flex flex-col gap-2 text-sm font-bold text-slate-700"}>
                    내용
                    <textarea
                        rows={9}
                        className={"resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-300 focus:border-teal-400 focus:bg-white focus:ring-4 focus:ring-teal-100"}
                        placeholder={"게시글 내용을 입력하세요."}
                        ref={contentRef}
                    />
                </label>
                <label className={"flex flex-col gap-2 text-sm font-bold text-slate-700"}>
                    작성자
                    <input
                        className={"h-12 rounded-xl border border-slate-200 bg-slate-50 px-4 text-slate-900 outline-none transition placeholder:text-slate-300 focus:border-teal-400 focus:bg-white focus:ring-4 focus:ring-teal-100"}
                        placeholder={"이름을 입력하세요."}
                        ref={authorRef}
                    />
                </label>
            </div>
        </form>

        <div className={"mt-4 flex justify-end gap-2"}>
            <button
                onClick={() => navigate("/")}
                className={"h-11 rounded-lg border border-slate-200 bg-white px-5 text-sm font-bold text-slate-700 shadow-sm transition hover:bg-slate-50"}
            >
                취소
            </button>
            <button
                onClick={onCreateBtnClick}
                className={"inline-flex h-11 items-center gap-2 rounded-lg bg-slate-950 px-5 text-sm font-bold text-white shadow-sm shadow-slate-300 transition hover:-translate-y-0.5 hover:bg-teal-600"}
            >
                <Send size={16} />
                작성하기
            </button>
        </div>
    </div>)
}

export default BoardCreatePage
