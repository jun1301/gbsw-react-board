import { supabase } from "@/lib/supabase/client";
import { useNavigate } from "react-router-dom";
import { Edit3, Eye, Trash2, UserRound } from "lucide-react";

const BoardItem = ({ board, onDelete }) => {
  const navigate = useNavigate();

  const onDeleteBtnClick = async () => {
    if (window.confirm("진짜 삭제할까요?")) {
      try {
        const { error } = await supabase
          .from("tb_board")
          .delete()
          .eq("id", board.id);

        if (error) {
          throw error;
        }

        onDelete(board.id);
        navigate("/");
      } catch (error) {
        console.error("삭제 실패:", error);
        alert(`삭제에 실패했습니다: ${error.message || error}`);
      }
    }
  };

  return (
    <article
      className={"group rounded-xl border border-transparent bg-white p-5 transition hover:border-slate-200 hover:bg-slate-50/70"}
    >
      <div className={"flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between"}>
        <div className={"min-w-0 flex-1"}>
          <div className={"flex flex-wrap items-center gap-2"}>
            <span className={"rounded-full bg-teal-50 px-2.5 py-1 text-xs font-bold text-teal-700"}>자유</span>
            <span className={"text-xs font-medium text-slate-400"}>{board.createdAt ?? "방금 전"}</span>
          </div>
          <h2 className={"mt-3 text-xl font-black leading-tight text-slate-950 transition group-hover:text-teal-700"}>
            {board.title}
          </h2>
          <p className={"mt-3 line-clamp-2 text-sm leading-6 text-slate-600"}>{board.content}</p>
        </div>

        <div className={"flex shrink-0 items-center gap-2 sm:pt-1"}>
          <button
            onClick={() => navigate(`/boards/${board.id}/edit`)}
            className={"inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-sm font-bold text-slate-600 transition hover:border-teal-200 hover:bg-teal-50 hover:text-teal-700"}
          >
            <Edit3 size={15} />
            수정
          </button>

          <button
            onClick={onDeleteBtnClick}
            className={"inline-flex h-9 items-center gap-1.5 rounded-lg border border-red-100 bg-white px-3 text-sm font-bold text-red-600 transition hover:border-red-200 hover:bg-red-50"}
          >
            <Trash2 size={15} />
            삭제
          </button>
        </div>
      </div>

      <div
        className={"mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-sm text-slate-500"}
      >
        <span className={"inline-flex items-center gap-1.5 font-medium"}>
          <UserRound size={15} />
          {board.author || "익명"}
        </span>
        <span className={"inline-flex items-center gap-1.5 font-medium"}>
          <Eye size={15} />
          {board.views ?? 0}
        </span>
      </div>
    </article>
  );
};

export default BoardItem;
