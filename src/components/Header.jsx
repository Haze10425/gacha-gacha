import { Link, NavLink, useNavigate } from "react-router-dom";
import { cx } from "@/lib/cx.js";
import { WRAP } from "@/lib/ui.js";
import { NAV } from "@/data/mock.js";
import Button from "./Button.jsx";

export default function Header({ guest }) {
  const navigate = useNavigate();
  const handleLogout = () => {
    // TODO: 서버 로그아웃 요청, 토큰·유저 상태 삭제
    navigate("/login", { replace: true });
  };

  return (
    <header className="sticky top-0 z-20 border-b-[3px] border-ink bg-bg">
      <div className={cx(WRAP, "flex h-[62px] items-center gap-3")}>
        <Link
          to="/"
          className="mr-auto flex items-center gap-2 text-2xl font-black no-underline"
        >
          <i className="size-[26px] rounded-full border-[3px] border-ink bg-[linear-gradient(90deg,var(--color-pink)_50%,var(--color-mint)_50%)]" />
          Gacha Gacha
        </Link>
        <nav
          aria-label="주요 메뉴"
          className="mr-4 hidden gap-6 self-stretch md:flex"
        >
          {NAV.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              end
              className={({ isActive }) =>
                cx(
                  "-mb-[3px] flex items-center border-b-[5px] pt-[3px] text-[17px] no-underline",
                  isActive ? "border-pink font-bold" : "border-transparent"
                )
              }
            >
              {n.label}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          {guest ? (
            <>
              <Button to="/login" size="sm">로그인</Button>
              <Button to="/signup" size="sm" variant="pink">회원가입</Button>
            </>
          ) : (
            <Button size="sm" onClick={handleLogout}>로그아웃</Button>
          )}
        </div>
      </div>
    </header>
  );
}
