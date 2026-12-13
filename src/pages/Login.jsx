import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { H1 } from '@/lib/ui.js';
import { Button, Panel, Field, Checkbox} from '@/components';

export default function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(true);
  const [showPw, setShowPw] = useState(false);

  const onSubmit = (e) => {
    e.preventDefault();
    // TODO: 로그인 API 연동
    navigate('/');
  };

  return (
    <div className="flex justify-center">
      <Panel size="lg" className="self-center w-2/5">
        <h1 className={`${H1} mb-5 text-center`}>로그인</h1>
        <form onSubmit={onSubmit}>
          <Field id="login-email" label="이메일" type="email" placeholder="capsule@example.com" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <Field
            id="login-pw" label="비밀번호" type={showPw ? 'text' : 'password'} placeholder="비밀번호" autoComplete="current-password"
            value={password} onChange={(e) => setPassword(e.target.value)}
            right={<button type="button" className="cursor-pointer text-sm text-muted underline" onClick={() => setShowPw((v) => !v)}>{showPw ? '숨기기' : '보기'}</button>}
          />
          <div className="-mt-1 mb-5 flex items-center justify-between">
            <Checkbox checked={remember} onChange={setRemember}>로그인 상태 유지</Checkbox>
            <Link to="/login" className="text-sm text-muted">아이디·비밀번호 찾기</Link>
          </div>
          <Button type="submit" variant="pink" block>로그인</Button>
        </form>
        <p className="mt-5 text-center text-muted">
          아직 계정이 없나요? <Link to="/signup" className="border-b-[3px] border-pink font-bold text-ink no-underline">회원가입</Link>
        </p>
      </Panel>
    </div>
  );
}
