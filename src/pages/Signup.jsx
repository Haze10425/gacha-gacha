import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { H1 } from "../lib/ui.js";
import { Button, Panel, Field, Checkbox } from "../components";

const TERMS = [
  { key: "tos", label: "이용약관 동의", required: true },
  { key: "privacy", label: "개인정보 수집·이용 동의", required: true },
];

const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

const isValidPassword = (password) =>
  password.length >= 8 && /[A-Za-z]/.test(password) && /\d/.test(password);

export default function Signup() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    passwordConfirm: "",
  });

  const [checkedEmail, setCheckedEmail] = useState("");

  const [agreements, setAgreements] = useState({
    tos: false,
    privacy: false,
  });

  const emailValid = isValidEmail(formData.email);
  const emailChecked = checkedEmail === formData.email;

  const passwordValid = isValidPassword(formData.password);
  const passwordMatch = formData.password === formData.passwordConfirm;

  const requiredAgreementsChecked = TERMS.filter((term) => term.required).every(
    (term) => agreements[term.key]
  );

  const allAgreementsChecked = TERMS.every((term) => agreements[term.key]);

  const canSubmit =
    emailValid &&
    emailChecked &&
    passwordValid &&
    passwordMatch &&
    requiredAgreementsChecked;

  const handleInputChange = (fieldName) => (event) => {
    setFormData((previousData) => ({
      ...previousData,
      [fieldName]: event.target.value,
    }));
  };

  const handleAllAgreementChange = (checked) => {
    setAgreements(Object.fromEntries(TERMS.map((term) => [term.key, checked])));
  };

  const handleAgreementChange = (termKey, checked) => {
    setAgreements((previousAgreements) => ({
      ...previousAgreements,
      [termKey]: checked,
    }));
  };

  const handleEmailCheck = async () => {
    if (!emailValid) return;

    // TODO: 이메일 중복체크
    setCheckedEmail(formData.email);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!canSubmit) return;

    // TODO: 회원가입 폼 전송
    navigate("/login");
  };

  return (
    <div className="flex justify-center">
      <Panel size="lg">
        <h1 className={`${H1} mb-5 text-center`}>회원가입</h1>

        <form onSubmit={handleSubmit}>
          <Field
            id="su-email"
            label="이메일"
            type="email"
            placeholder="이메일을 입력하세요."
            value={formData.email}
            onChange={handleInputChange("email")}
            maxLength={100}
            tone={emailChecked ? "ok" : undefined}
            help={
              emailChecked
                ? "사용할 수 있는 이메일이에요."
                : "이메일 형식을 확인해 주세요."
            }
            right={
              <Button
                size="sm"
                disabled={!emailValid}
                variant="mint"
                onClick={handleEmailCheck}
              >
                중복확인
              </Button>
            }
          />

          <div className="grid gap-x-3.5 md:grid-cols-2">
            <Field
              id="su-pw"
              label="비밀번호"
              type="password"
              autoComplete="new-password"
              value={formData.password}
              onChange={handleInputChange("password")}
              tone={formData.password && !passwordValid ? "err" : undefined}
              help="8자 이상, 영문+숫자 포함"
            />

            <Field
              id="su-pw2"
              label="비밀번호 확인"
              type="password"
              autoComplete="new-password"
              value={formData.passwordConfirm}
              onChange={handleInputChange("passwordConfirm")}
              tone={
                formData.passwordConfirm && !passwordMatch ? "err" : undefined
              }
              help={
                formData.passwordConfirm && !passwordMatch
                  ? "비밀번호가 일치하지 않습니다."
                  : undefined
              }
            />
          </div>

          <fieldset className="mt-1.5 mb-5 rounded-2xl border-[3px] border-ink bg-bg px-4 py-3">
            <legend className="sr-only">약관 동의</legend>

            <Checkbox
              strong
              checked={allAgreementsChecked}
              onChange={handleAllAgreementChange}
            >
              전체 동의
            </Checkbox>

            {TERMS.map((term) => (
              <Checkbox
                key={term.key}
                checked={agreements[term.key]}
                onChange={(checked) => handleAgreementChange(term.key, checked)}
                note={term.required ? "필수" : "선택"}
              >
                {term.label}
              </Checkbox>
            ))}
          </fieldset>

          <Button type="submit" variant="pink" block disabled={!canSubmit}>
            가입하기
          </Button>
        </form>
      </Panel>
    </div>
  );
}
