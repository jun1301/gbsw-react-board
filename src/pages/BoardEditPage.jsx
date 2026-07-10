import { supabase } from "@/lib/supabase/client";
import { useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";

const BoardEditPage = ({ boards, onUpdate }) => {
  const { id } = useParams();
  const board = boards.find(
    (board) => board.id === Number(id) || board.id === id,
  );
  const titleRef = useRef();
  const contentRef = useRef();
  const authorRef = useRef();
  const navigate = useNavigate();

  const onUpdateBtnClick = async () => {
    const title = titleRef.current.value.trim();
    const content = contentRef.current.value.trim();
    const author = authorRef.current.value.trim();

    if (!title || !content || !author) {
      alert("모든 필드를 입력해주세요.");
      return;
    }

    try {
      // Supabase 테이블 구조에 author 컬럼이 없으므로 데이터베이스에는 title과 content만 업데이트합니다.
      const { error } = await supabase
        .from("tb_board")
        .update({
          title,
          content,
        })
        .eq("id", board.id);

      if (error) {
        throw error;
      }

      // 리액트 상태(State) 구조에는 author가 필요하므로 로컬 상태는 그대로 업데이트해 줍니다.
      onUpdate({ id: board.id, title, content, author });
      navigate("/");
    } catch (error) {
      console.error("수정 실패:", error);
      alert(`게시글 수정에 실패했습니다: ${error.message || error}`);
    }
  };

  if (!board) {
    return (
      <div
        className={
          "mx-auto w-full max-w-2xl rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm shadow-slate-200/80"
        }
      >
        <h1 className={"text-2xl font-black text-slate-950"}>
          게시글을 찾을 수 없습니다.
        </h1>
        <button
          onClick={() => navigate("/")}
          className={
            "mt-6 h-11 rounded-lg bg-slate-950 px-5 text-sm font-bold text-white transition hover:bg-teal-600"
          }
        >
          목록으로
        </button>
      </div>
    );
  }

  return (
    <div className={"mx-auto w-full max-w-3xl"}>
      <div className={"mb-6"}>
        <button
          onClick={() => navigate("/")}
          className={
            "mb-5 inline-flex h-9 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-sm font-bold text-slate-600 shadow-sm transition hover:bg-slate-50"
          }
        >
          <ArrowLeft size={16} />
          목록
        </button>
        <span className={"text-sm font-bold text-teal-700"}>Edit Post</span>
        <h1
          className={"mt-2 text-3xl font-black tracking-tight text-slate-950"}
        >
          게시글 수정
        </h1>
        <p className={"mt-2 text-sm leading-6 text-slate-500"}>
          내용을 다시 정리하고 저장해보세요.
        </p>
      </div>

      <form
        className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/80"
        onSubmit={(e) => e.preventDefault()}
      >
        <div className={"flex flex-col gap-5"}>
          <label
            className={"flex flex-col gap-2 text-sm font-bold text-slate-700"}
          >
            제목
            <input
              className={
                "h-12 rounded-xl border border-slate-200 bg-slate-50 px-4 text-slate-900 outline-none transition placeholder:text-slate-300 focus:border-teal-400 focus:bg-white focus:ring-4 focus:ring-teal-100"
              }
              placeholder={"제목을 입력하세요"}
              defaultValue={board.title}
              ref={titleRef}
            />
          </label>
          <label
            className={"flex flex-col gap-2 text-sm font-bold text-slate-700"}
          >
            내용
            <textarea
              rows={9}
              className={
                "resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-300 focus:border-teal-400 focus:bg-white focus:ring-4 focus:ring-teal-100"
              }
              placeholder={"게시글 내용을 입력하세요."}
              ref={contentRef}
              defaultValue={board.content}
            />
          </label>
          <label
            className={"flex flex-col gap-2 text-sm font-bold text-slate-700"}
          >
            작성자
            <input
              className={
                "h-12 rounded-xl border border-slate-200 bg-slate-50 px-4 text-slate-900 outline-none transition placeholder:text-slate-300 focus:border-teal-400 focus:bg-white focus:ring-4 focus:ring-teal-100"
              }
              placeholder={"이름을 입력하세요."}
              ref={authorRef}
              defaultValue={board.author}
            />
          </label>
        </div>
      </form>

      <div className={"mt-4 flex justify-end gap-2"}>
        <button
          onClick={() => navigate("/")}
          className={
            "h-11 rounded-lg border border-slate-200 bg-white px-5 text-sm font-bold text-slate-700 shadow-sm transition hover:bg-slate-50"
          }
        >
          취소
        </button>
        <button
          onClick={onUpdateBtnClick}
          className={
            "inline-flex h-11 items-center gap-2 rounded-lg bg-slate-950 px-5 text-sm font-bold text-white shadow-sm shadow-slate-300 transition hover:-translate-y-0.5 hover:bg-teal-600"
          }
        >
          <Save size={16} />
          수정하기
        </button>
      </div>
    </div>
  );
};

export default BoardEditPage;
