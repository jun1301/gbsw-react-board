import BoardItem from "../components/BoardItem.jsx";
import {useNavigate} from "react-router-dom";
import { PenLine, Sparkles } from "lucide-react";

const BoardListPage = ({boards, onDelete}) => {
    const navigate = useNavigate();

    return (
        <div className={"flex w-full flex-col gap-5"}>
            <section className={"overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm shadow-slate-200/80"}>
                <div className={"flex flex-col justify-between gap-6 border-b border-slate-100 px-6 py-7 sm:flex-row sm:items-end"}>
                    <div>
                        <div className={"inline-flex items-center gap-2 rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-teal-700"}>
                            <Sparkles size={14} />
                            GBSW Community
                        </div>
                        <h1 className={"mt-4 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl"}>게시글 목록</h1>
                        <p className={"mt-3 max-w-2xl text-sm leading-6 text-slate-500"}>
                            학교 생활, 개발 기록, 궁금한 내용을 자유롭게 공유하는 커뮤니티입니다.
                        </p>
                    </div>
                    <button
                        onClick={() => navigate("/boards/new")}
                        className={"inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-slate-950 px-5 text-sm font-bold text-white shadow-sm shadow-slate-300 transition hover:-translate-y-0.5 hover:bg-teal-600"}
                    >
                        <PenLine size={16} />
                        글 작성
                    </button>
                </div>
                <div className={"grid gap-4 px-6 py-4 text-sm text-slate-600 sm:grid-cols-3"}>
                    <div>
                        <p className={"text-xs font-bold uppercase text-slate-400"}>Posts</p>
                        <p className={"mt-1 text-xl font-black text-slate-950"}>{boards.length}</p>
                    </div>
                    <div>
                        <p className={"text-xs font-bold uppercase text-slate-400"}>Board</p>
                        <p className={"mt-1 font-semibold text-slate-800"}>자유 게시판</p>
                    </div>
                    <div>
                        <p className={"text-xs font-bold uppercase text-slate-400"}>Status</p>
                        <p className={"mt-1 font-semibold text-teal-700"}>활성화됨</p>
                    </div>
                </div>
            </section>

            <section className={"rounded-2xl border border-slate-200 bg-white p-2 shadow-sm shadow-slate-200/80"}>
                <div className={"flex items-center justify-between border-b border-slate-100 px-4 py-3"}>
                    <div>
                        <h2 className={"text-sm font-black text-slate-950"}>최신 글</h2>
                        <p className={"mt-1 text-xs text-slate-500"}>최근 등록된 게시글을 확인해보세요.</p>
                    </div>
                </div>
                <div className={"grid gap-2 p-2"}>
                    {boards.length === 0 && (
                        <div className={"rounded-xl border border-dashed border-slate-300 bg-slate-50 p-12 text-center text-sm font-semibold text-slate-500"}>
                            아직 게시글이 없습니다.
                        </div>
                    )}

                    {boards.map(board => (
                        <BoardItem key={board.id} board={board} onDelete={onDelete}/>
                    ))}
                </div>
            </section>
        </div>
    )
}

export default BoardListPage
