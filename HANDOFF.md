# 인수인계 메모

- 작성: 2026-11-22. 운영자에게 `dev` 미리보기 업데이트 이메일을 보냈다. 다음 보고서는 이번 발송 이후에 완료한 작업부터 작성한다.
- 프로젝트: Purple Heart Project 웹사이트 리뉴얼. 개발 중이며 새 사이트는 아직 공개하지 않았다.

## 이번 세션에서 한 일

- 스폰서 로고 빈칸 수정(2026-12-08, Claude): 홈 `Our Sponsors` 띠에서 로고가 5개 정도만 보이고 나머지(GeekNavy, SurfPrep, IDC Woodcraft, Andy Bird builds 등)는 빈칸으로 지나가는 문제가 있었다. 원인은 `next/image`의 기본 lazy loading이다. 잘려 있는 띠(`overflow-hidden`) 안에서 옆으로 흘러 들어오는 이미지를 브라우저가 제때 불러오지 않았다. `components/Sponsors.tsx`의 로고 `Image`에 `loading="eager"`를 넣었다. 로컬 1024px·1920px에서 로고 18개(9개×2)가 모두 로드되고 화면에 보이는 것을 확인했다. `npx tsc --noEmit`, `npm run lint` 통과. 실제 기기와 배포는 확인하지 않았다.
- 가입 이후 흐름 확인(2026-12-08, Claude): Constant Contact에서 보기만 했고 설정은 바꾸지 않았다. 개발자 계정 역할은 **Account manager**다.
  - inline 폼 자체 Settings에는 Devices, Constant Contact Branding만 있다. 알림·환영 메일 옵션은 없다.
  - Settings → Advanced settings → Subscriber emails & pages: **Welcome email Inactive, Confirm opt-in Inactive**, Renew consent Inactive. Profile page와 Update Subscriber Profile만 Active다. 그래서 지금은 가입하면 확인 메일 없이 바로 구독되고, 환영 메일도 가지 않는다.
  - Automations 페이지에는 만든 자동화가 없다(환영 메일 템플릿 추천만 보인다).
  - 새 가입자를 운영자에게 알려 주는 설정은 찾지 못했다(Account emails 탭은 발신 도메인과 주소 목록뿐이다). 운영자는 Contacts → `Website Sign-up` 목록에서 직접 봐야 하는 것으로 보인다.
  - 최근 캠페인(`Nov 2026 Newsletter` 2026-11-15, 1,255명 발송, 오픈 61%)의 받는 목록에 **`Website Sign-up`을 포함해 거의 모든 목록**이 들어 있다. 다른 최근 캠페인도 1,243~1,256명에게 나가 비슷한 것으로 보인다(목록은 Nov 2026 Newsletter만 열어 봤다). 따라서 새 사이트에서 가입한 사람도 다음 뉴스레터부터 받게 된다.
  - 계정의 Business details 웹사이트가 `http://ThePHP.org`이고, 폼 동의 안내문에 이 주소가 나온다.
  - **공개 전환 때 주의:** `Nov 2026 Newsletter`의 링크가 현재 Wix 주소(`/2026-wall-of-heroes`, `/program-application`, `/application`, `/donate-new`, `/wall-of-heroes-main`)를 가리킨다. 새 사이트로 도메인을 바꾸면 이미 보낸 뉴스레터의 링크가 깨지므로, 이 경로들의 리디렉트를 준비해야 한다.
- 뉴스레터 가입을 Constant Contact inline 폼으로 교체(2026-12-08, Claude): 개발자가 "A: Constant Contact 폼 붙이기"를 골랐다.
  - Constant Contact(운영자 계정, 개발자 사용자로 로그인)에 inline 폼 **`New Website - Home Page Sign-up`**을 새로 만들고 게시(Active)했다. 받는 목록은 **`Website Sign-up`**, 입력 칸은 Email 하나, 버튼 글자는 사이트와 같은 `Sign up`으로 바꿨다. 폼 제목(`Sign up for updates!`)과 설명은 Constant Contact 기본값 그대로 두고 사이트에서는 CSS로 숨긴다. 폼 ID `dfcad033-4d32-45e7-9d4c-90ff3b306cf7`, 계정 universal code 값 `fce44bf8686cd82a612d9b2b20d0ce62`.
  - `components/NewsletterSignup.tsx`(전면 교체): 기존 `/api/newsletter` 호출 폼 대신 `<div class="ctct-inline-form" data-form-id=…>`를 그리고, Constant Contact 위젯 스크립트(`static.ctctcdn.com/.../signup-form-widget.min.js`)를 한 번만 넣는다. 다른 페이지에 갔다가 홈으로 돌아오면(클라이언트 이동) 위젯이 폼을 다시 그리지 않으므로, 이미 로드된 `window.SignUpFormWidget`의 `Api.destroyAll()`과 `main()`을 불러 다시 그린다. 이 두 함수는 공식 문서에 없는 내부 함수라서, 실패하면 스크립트를 다시 넣도록 했다. 입력칸에 기존과 같은 `Email address` placeholder를 넣는다.
  - `app/globals.css` 끝에 `.ctct-signup` 범위의 스타일을 추가했다. 남색 띠에 맞춰 배경 투명, 흰 입력칸, 메이플 버튼, 넓은 화면은 입력칸·버튼 한 줄, 휴대폰은 입력칸→버튼→안내문 순서다. Constant Contact의 빨간 오류색(!important)을 메이플로 덮었다(빨강은 Donate 전용). Constant Contact가 나중에 넣는 스타일을 이기려고 `!important`를 많이 썼다.
  - 같은 계정의 2024년 **`Banner Form`(Active)**도 같은 스크립트로 모든 페이지에 뜬다. 요청 범위가 아니어서 새 사이트에서만 `body > .ctct-banner-form { display: none }`으로 숨겼다. Constant Contact의 배너 설정은 건드리지 않았다(현재 Wix 사이트에서 쓰일 수 있음).
  - **새로 보이는 화면 문구(개발자 검토 필요, Constant Contact가 넣음):** 동의 안내문 "By submitting this form, you are consenting to receive marketing emails from: Purpleheartproject, PO Box 61, Hilo, HI, 96721, US, http://ThePHP.org. …"와 "Emails are serviced by Constant Contact." 링크, Constant Contact 로고, 오류 문구 "Please enter your email address in name@email.com format.", 가입 후 "Thanks for signing up!" / "You can unsubscribe at any time …"(기존 사이트 문구는 "Thank you for signing up."). 동의 안내문의 회사 이름·주소·웹사이트는 Constant Contact 계정 설정에서 온다. Google reCAPTCHA 배지가 화면 오른쪽 아래에 보인다.
  - 이제 쓰지 않는 API 방식 파일(`app/api/newsletter/route.ts`, `lib/constant-contact.ts`, `scripts/constant-contact-auth.mjs`, 모두 미추적)은 지우지 않고 남겨 두었다. 지울지는 개발자가 정한다. 환경변수 4개도 더 이상 필요 없다.
  - 미리보기용 `.claude/launch.json`(`npm run dev`, 포트 3000)을 새로 만들었다.
  - 확인: 로컬 개발 서버에서 1280px와 375px 화면, 다른 페이지→홈 이동 2회(폼 1개·스크립트 1개 유지), 잘못된 주소 입력 시 오류 표시(메이플색), 배너 숨김을 확인했다. `npx tsc --noEmit`, `npm run lint`, `git diff --check` 통과. **실제 이메일로 가입해 `Website Sign-up` 목록에 들어가는지는 아직 시험하지 않았다(운영자 계정에 실제 연락처가 생기므로 개발자 확인 후 진행). 배포와 실제 기기도 확인하지 않았다.** 커밋하지 않았다.
  - 개발 서버 주의: 이번에 `app/globals.css`를 고쳐도 Turbopack이 이전 CSS를 계속 내보내는 일이 있었다. 개발 서버를 멈추고 `.next/dev`를 지운 뒤 다시 켜니 반영됐다.
- Constant Contact 확인(2026-12-08, Claude): 운영자가 개발자를 Constant Contact 사용자로 초대했고, 개발자가 `gukkim132@gmail.com`으로 계정을 만들었다(3개 사용자 자리 중 하나). 운영자는 inline sign-up form 임베드 안내 링크(`https://knowledgebase.constantcontact.com/email-digital-marketing/tutorials/KnowledgeBase/18265-Create-an-inline-contact-sign-up-form-to-embed-on-a-website?lang=en_US`)를 메일로 보냈다. Chrome에서 보기만 했고 바꾼 것은 없다.
  - 목록은 34개다(목록과 세그먼트 포함). 웹사이트용으로 보이는 `Website Sign-up`(4명, 2024-01-06 생성)과 `General Interest`(16명)가 있다. 나머지는 기부자, 선정자, 워크숍, Bench Brigade 등 용도별 목록이다.
  - Sign-up forms에는 `Banner Form`(Active, 2024-01-06, 가입 4건)과 초안 상태의 랜딩 페이지 폼만 있다. **사이트에 넣을 inline 폼은 아직 없다.**
  - 개발자 계정의 역할(권한 수준)과 API 사용 가능 여부는 확인하지 않았다.
- 지원서 후속(같은 날, 개발자 판단): 지원서와 Blue Chip 추천서 작업은 뒤로 미루고 뉴스레터 가입을 먼저 끝내기로 했다. 개발자가 알기로는 운영자가 지원서 알림 메일을 받고 지원자에게 직접 답장한다. 그래서 `PHP Submission Accepted`, `PHP Submission Rejected`, `Did Not Get Selected` 자동 메일과 `2027 Applications` 보드를 실제로 쓰는지 운영자에게 물어봐야 한다.
- Wix 지원서 처리 방식 조사(2026-12-08, Claude): 사용자 Chrome에서 Admin 권한으로 보기만 했다. 자동화 편집 화면은 열지 않았고 설정과 데이터는 바꾸지 않았다. 지원자 개인 정보는 이 메모에 적지 않는다.
  - 장학 지원서: 공개 페이지 `/application` → `/application-form`의 Old Wix Forms `PHP Application Form`. 제출하면 다음 일이 일어난다.
    - 저장: Wix CMS 폴더 `PHP Application Databases`의 컬렉션 `PHP Application Form`(`/wix-cms/data/subscribers084`)에 67건이 있다(최신 2026-12-06). 업로드한 복무 증명서도 여기 함께 저장되는 것으로 보이지만 열어 보지 않았다. 자동화 실행 수(485회)보다 적으므로 오래된 제출은 지워졌거나 다른 곳으로 옮겨졌을 수 있다.
    - Google Sheets 복사: 자동화 `PHP Application Update Google Forms`(ACTIVE, 463회, 마지막 2026-12-06)가 제출마다 Google Sheets를 갱신한다. **어느 Google 계정·시트인지는 편집 화면에서만 보여서 확인하지 않았다.** 운영자에게 물어봐야 한다.
    - 접수 메일: `PHP Application Submission Email`(ACTIVE, 485회)이 지원자에게 메일을 보낸다. 미리보기 문구는 "Your application has been successfully submitted"류다. 게시되지 않은 수정 사항이 있다.
    - 지원자 연락처가 생기고 `PHP Application Form` 라벨이 붙는다. 그 결과 Email 구독자로도 잡힌다.
  - 지원자 관리 보드: Contacts → Workflows의 `2027 Applications`. 단계는 Need Initial Review(6), Accepted Submissions(0), Needs Scoring(64), Rejected Submissions(11), Didnt get Selected(69), Blue Chip Holdover(0), TTH Class Assigned(0), Archive(267)이다. 카드는 대부분 자동화로 들어온다. 카드를 옮기면 `PHP Submission Accepted`(415회), `PHP Submission Rejected`, `Did Not Get Selected`(236회) 메일이 나간다. `Give Us More Time`은 INACTIVE다. 다른 Workflow 보드가 있는지는 확인하지 않았다.
  - Blue Chip: 새 Wix Forms의 `Blue Chip Form`(제출 22건). 자동화 `Blue Chip Received`(ACTIVE, 90회)가 관리자 알림 메일(Get an email)과 제출자 메일(Send an email)을 보낸다. 받는 주소는 확인하지 않았다. CMS에 `Stand Alone Blue Chip` 컬렉션도 있다.
  - 그 밖에 Scholarship Agreement, Photo Waiver, Email Confirm #1, PHP Waiver를 Google Sheets로 보내는 자동화 4개는 ACTIVE지만 실행 0~4회이고 "Some of the forms are missing" 오류가 있다. 현재는 사실상 쓰이지 않는 것으로 보인다.
  - 새 사이트(`app/programs/page.tsx`)에는 지원서 폼이 없다. `Apply Now`와 `Submit a Blue Chip Recommendation` 버튼은 `/contact`로 가고, `app/contact/page.tsx`의 폼은 전송 기능이 없다.
- Wix 뉴스레터 현황 조사(2026-12-08, Claude): 운영자가 개발자 역할을 **Admin (Co-Owner)**로 바꿨다(Roles & Permissions에서 확인). 사용자 Chrome에서 보기만 했고 Wix 설정과 데이터는 바꾸지 않았다. 개인 정보는 이 메모에 적지 않는다.
  - Contacts: 전체 연락처 648명, `Email subscribers` 424명, 사이트 회원 14명.
  - 구독자 424명 중 409명에 `PHP Application Form` 라벨이 있다. 즉 대부분은 장학 프로그램 지원자다. 뉴스레터 가입 폼 라벨인 `Subscriptions`와 `Subscriptions 2`로 현재 구독 중인 사람은 0명이다. 나머지 15명의 출처는 확인하지 않았다.
  - 공개 지원서 `https://www.thepurpleheartproject.org/application-form`(Old Wix Forms)에서는 화면에 보이는 뉴스레터/마케팅 수신 동의 문구를 찾지 못했다. 폼 안의 체크박스는 하나뿐이고 라벨이 없는 필수 항목이다(reCAPTCHA 옆, 용도 미확인). 지원자가 폼 설정으로 자동 구독됐을 가능성이 높지만, 에디터의 폼 설정은 열어 보지 않았다.
  - Email Marketing: 발송된 캠페인 0개, 예약 0개, 보관 0개. 2026-10-12에 수정한 제목 없는 초안 `Add a Catchy Header` 1개만 있다. **Wix로 뉴스레터를 보낸 기록은 없다.** 자동 이메일(지원서 접수·선정·탈락 안내, Blue Chip, 명함 주문 등)은 따로 켜져 있다. 발신자 4개는 도메인 인증이 안 돼 있다.
  - 같은 날 운영자와의 통화로 정리됐다(아래 "소유자가 결정한 것" 참고). 실제 뉴스레터는 Wix가 아니라 운영자의 Constant Contact 계정에서 관리하고 보내 왔다. 그래서 Wix Email Marketing에 발송 기록이 없다. Wix 구독자 424명을 Constant Contact로 옮기는 문제는 더 이상 결정할 일이 아니다.
- Wix 권한 재확인(2026-12-07, Claude): 다시 확인했지만 결과는 같다. 역할은 Website Designer(Dec 17, 2025)이고 `/contacts`는 접근 불가다. Gmail에는 운영자의 답장이 없고, 개발자가 보낸 메일만 있다.
- Wix 권한 재확인(2026-12-06, Claude): 운영자가 권한을 줬다고 연락해 와서 사용자 Chrome에서 확인했다. 보기만 했고 설정은 바꾸지 않았다.
  - 사이트 ID는 `1d080617-1906-4f7e-b520-bd34660d9ba2`다. 대시보드 `/contacts`와 `/email-marketing` 모두 여전히 "You can't access this page / necessary permissions"가 나온다. 사이드바의 `Customers & Leads`에도 Contacts 없이 Forms & Submissions와 Deals만 보인다.
  - Settings → Roles & Permissions(`/collaboration/collaborators`)에서 개발자(Guk Kim, Agency) 역할은 **Website Designer**이고 상태는 Active, 날짜는 Dec 17, 2025로 바뀌지 않았다. 다른 협업자는 Luther Shealy(Owner), Devon Wright(Customer Relations Manager, Website Designer), Brent Nelson(Website Manager), FH Design(Agency, Website Manager), michael.whittington(Website Manager, Expired Feb 25, 2026)이다.
  - 연결된 Gmail에서 최근 10일간 Wix 초대·역할 변경 메일을 찾지 못했다. 운영자가 다른 사람의 역할을 바꿨거나 저장하지 않았을 수 있다. 운영자에게 Roles & Permissions에서 Guk Kim 행의 역할을 Admin(Co-Owner)으로 바꾸고 저장해 달라고 다시 요청해야 한다. 구독자·과거 캠페인·가입 설정 조사는 그 뒤로 미뤘다.
- 문의 폼 수신 주소 조사(2026-11-23, Claude): 기존 Wix 사이트를 사용자 Chrome에서 읽기만 했고, 설정은 바꾸지 않았다.
  - Wix Contact 페이지 폼은 Old Wix Forms의 `Contact Form Contact Page`다. 입력 칸은 First Name, Last Name, Email(필수), Message다.
  - 에디터의 Form Settings → Email Notifications 수신 주소는 `Luther.Shealy@thepurpleheartproject.org` 하나뿐이다. 사이트에 적힌 `info@thepurpleheartproject.org`로는 알림이 가지 않는다.
  - 앱 자동화 `New submission received for Contact Form Contact Page`(ACTIVE)가 제출 때 알림 메일을 보내고 Wix Inbox에 표시한다. 누적 37회 실행됐고 마지막 실행은 2026-11-20이다. 최근 30일 실행 17건 중 대부분이 `Skipped`였으며 원인은 확인하지 않았다.
  - MX 조회 결과 `thepurpleheartproject.org` 메일은 Microsoft 365(Outlook)가, `thephp.org` 메일은 Google Workspace가 받는다. `info@`가 실제 메일함인지, Luther 주소로 가는 별칭인지는 확인하지 못했다.
  - 운영자에게 새 문의 폼의 수신 주소를 물어보기로 했다(아래 확인 대기 5번).
- 뉴스레터 구독자 수·발송 이력 조사(2026-11-23, Claude): 운영자에게 보낸 질문(구독자 수, Wix로 뉴스레터를 보낸 적과 빈도)의 답을 Wix에서 직접 찾으려 했다.
  - 개발자 계정은 이 사이트의 `Email Marketing`과 `Contacts` 페이지 모두 "You can't access this page / necessary permissions" 화면이 나온다. 구독자 수와 과거 캠페인은 볼 수 없다.
  - 볼 수 있던 단서: Old Forms 뉴스레터 가입 폼 두 개의 알림 자동화 실행 수가 `Subscribe to our newsletter • Don't miss out!` 1회(2026-05-14), `... 3` 0회다. 이 수는 자동화가 생긴 뒤의 가입 폼 제출 횟수일 뿐 전체 구독자 수가 아니다. 구독자는 회원 가입이나 다른 폼, 가져오기로도 생기기 때문이다.
  - 운영자의 답을 기다리거나, 사이트 소유자가 개발자 계정의 역할을 Admin 등으로 올려 주면 직접 확인할 수 있다.
- 신규 AI용 `Purple-Heart-Project-AI-Onboarding.md`를 작성했다. 사이트 목적과 Wix 교체 계획, 개발 단계, Git과 미리보기, 작업 규칙, 운영자 보고 기준을 담았다. 아래 뉴스레터 연동 코드의 현재 상태도 반영했다.
- (2026-12-08에 Constant Contact inline 폼으로 교체됨, 위 항목 참고) 뉴스레터 가입 연결(2026-11-22, Claude): 홈 하단 `Stay in Contact with PHP`의 이메일 가입을 Constant Contact에 실제로 저장하도록 구현했다. 더블 옵트인(확인 메일)은 일단 넣지 않고 바로 구독으로 했으며, 나중에 다시 검토한다.
  - `lib/constant-contact.ts`(신규): 서버 전용. 환경변수의 Long Lived Refresh Token으로 액세스 토큰을 받아 메모리에 캐시하고, `POST https://api.cc.email/v3/contacts/sign_up_form`으로 `CONSTANT_CONTACT_LIST_ID` 목록에 추가한다. 401이면 토큰을 한 번 새로 받아 재시도한다.
  - `app/api/newsletter/route.ts`(신규): `POST /api/newsletter`. 이메일 형식·50자 제한 검사, 숨은 `company` 필드(봇용 허니팟), 환경변수 누락 시 503, Constant Contact 오류 시 502를 돌려준다.
  - `components/NewsletterSignup.tsx`(수정): 실제로 API를 호출하고 전송 중/오류 상태를 추가했다. 기존 디자인과 `Thank you for signing up.` 문구는 그대로다. **새로 추가한 화면 문구(개발자 검토 필요):** `Signing up…`, `Please enter a valid email address.`, `Sorry, we couldn't sign you up right now. Please try again later.`
  - `scripts/constant-contact-auth.mjs`(신규): 1회용. `node --env-file=.env.local scripts/constant-contact-auth.mjs`로 실행하면 Constant Contact 로그인 후 refresh token과 연락처 목록(`list_id`)을 터미널에 출력한다. Redirect URI는 `http://localhost:3456/callback`.
  - 필요한 환경변수(로컬 `.env.local`과 Vercel Production·Preview 모두): `CONSTANT_CONTACT_CLIENT_ID`, `CONSTANT_CONTACT_CLIENT_SECRET`, `CONSTANT_CONTACT_REFRESH_TOKEN`, `CONSTANT_CONTACT_LIST_ID`. 개발자 포털에서 API 키의 OAuth2 탭을 반드시 **Long Lived Refresh Tokens**로 설정한다(Rotating이면 서버리스 환경에서 새 토큰을 저장할 곳이 없어 연결이 끊긴다).
  - 확인: 클라우드 작업 환경에서 같은 `tsconfig.json`과 next 16.2.4로 `tsc --noEmit` 통과, 가짜 Constant Contact 응답으로 라우트 동작(잘못된 이메일 400, 허니팟 200, 미설정 503, 정상 200, 토큰 캐시, 오류 502)을 확인했다. **로컬 폴더에서 `npx tsc --noEmit`/`npm run lint`는 아직 돌리지 못했고, 실제 Constant Contact 계정과 브라우저 화면 테스트도 하지 않았다.** 커밋하지 않았다.
- 인증 정보 띠(2026-11-22): `app/page.tsx`의 세 항목이 차지하는 실제 너비로 묶음을 배치하고 가운데 정렬했다. `dev` 원격 커밋 `6d80b1d`가 Vercel에서 성공했고, 1800px 브라우저에서 좌우 여백이 모두 439px인 것을 확인했다.
- 운영자 보고 기준(2026-11-22): 개발자가 이메일 발송을 확인했다. 발송본에는 페이지 가독성 개선(글자 크기, 줄·글자 간격, 명암, 버튼과 링크), 홈 사진 조정(도구와 리본, 모바일 사진 배치), 인증 정보 중앙 정렬을 담았다. 운영자에게 `dev` `6d80b1d`와 비교용 `staging` `9f2fa8d` 링크를 함께 전달하고, 이전 이메일도 참고하도록 안내했다. 다음 보고에는 이 이메일 이후 완료한 작업부터 담는다. 뉴스레터의 운영 가능 여부는 환경변수 설정과 실제 가입 검증 상태에 맞춰 설명한다.
- 별도 검토용 초안 `Purple-Heart-Project-Website-Update.html`에는 홈 사진과 `What PHP Does` 사진 요청이 들어 있다. 발송본 기준은 위 이메일 기록을 따른다.
- Toolbar 재확인(2026-11-22): 프로젝트의 Pre-Production·Production은 둘 다 Off이고 Preview의 `VERCEL_PREVIEW_FEEDBACK_ENABLED`는 `0`이다. 새 `dev` 배포의 비로그인 HTML 응답에는 Toolbar 스크립트가 없었다. 사용자 Chrome 탭의 DOM에는 Vercel 피드백 스크립트가 로드됐지만 새로고침 후 화면에서 아이콘이 나타나는 현상은 재현하지 못했다. 로컬 `127.0.0.1:3000`에는 별도의 Next.js 개발 표시가 있다.
- `dev` 배포(2026-11-22): `app/`과 `components/`의 디자인 변경 17개 파일을 원격 커밋 `7d27ae9`에 반영했다. Vercel 배포가 성공했고, 인증 없이 기존 `dev` 주소를 열어 최신 홈페이지가 표시되는 것을 확인했다.
- 홈 이미지(2026-11-22): `app/page.tsx`에서 망치 손잡이 끝까지 담긴 `/hero-workbench.png`를 쓴다. 사진 레이어를 위로 올려 망치 위 빈 공간을 덜어냈다. 넓은 화면에서는 히어로 최소 높이를 `max(34rem, 34vw)`로 잡아 도구 아래 작업대 앞면도 보이게 했다. 좁은 화면에서는 오른쪽 도구가 모두 들어오는 사진을 제목 위에 배치하고, 사진 아래쪽을 남색 배경과 이어지게 했다. What PHP Does 오른쪽에는 다음 사진을 넣을 점선 빈 칸이 있다.
- 히어로 리본(2026-11-22): `app/page.tsx`에서 `xl`(기본 1280px) 이상의 좌우 그라데이션을 `40%` 지점에서 농도 70%, `52%` 지점에서 투명으로 조정했다. 제목과 설명 뒤는 어둡게 유지하고, 리본의 왼쪽 끝에서 오른쪽 끝까지 사진 색이 드러나도록 했다.
- 가독성 작업(2026-11-21): `app/globals.css`에서 본문 기본 크기를 18px로 올리고, 줄 간격과 살짝 넓은 글자 간격을 넣었다. 보조 글 색 `--brand-mid`를 `#566173`에서 `#3f4b5c`로 어둡게 해서 종이색 배경에서 AAA에 가깝게 맞췄다. 테두리 `--line`도 조금 진하게 했다. 어두운 띠의 보조 글용 `--on-dark-muted`(`#e8eef6`)를 추가했다. 키보드 포커스 윤곽선을 전역으로 더 뚜렷하게 했다.
- 공통 컴포넌트 `components/PageHeader.tsx`, `components/PageSection.tsx`, `components/Footer.tsx`, `components/Sponsors.tsx`, `components/Navbar.tsx`, `components/NewsletterSignup.tsx`에서 본문·링크·버튼·폼 글씨를 키웠다. 작은 대문자 라벨의 `tracking-widest`를 `tracking-wide`로 줄였다 크기를 `text-sm`으로 올렸다.
- 홈과 서브페이지(`app/page.tsx`, about, programs, donate, contact, news, events, gallery, governance, bench-brigade)에서 `text-sm` 본문·캡션·버튼을 `text-base` 또는 그 이상으로 올렸다. 어두운 배경의 `text-white/80` 계열은 `text-on-dark-muted`로 바꿨다. 화면 문구 내용은 바꾸지 않았다.
- 로컬에서 홈과 About을 확인했다. `document.body` 계산값이 `font-size: 18px`, `brand-mid`가 `rgb(63, 75, 92)`였다. `npx tsc --noEmit`와 `npm run lint`는 통과했다. 390px 모바일과 실제 iPhone/Safari는 확인하지 않았다.
- Vercel Toolbar(같은 날 앞선 작업): 팀 Pre-Production/Production Toolbar를 Off로 바꿨다. `purple-heart-project` Preview에 `VERCEL_PREVIEW_FEEDBACK_ENABLED=0`을 넣었다. `dev`와 `staging`을 다시 배포했다. 코드 커밋은 없었다. 같은 팀의 `nextjs-learning`은 프로젝트 값이 비어 있어 팀 설정을 따른다.

작업 순서는 ① 사이트 구조 → ② 주요 기능의 틀 → ③ 디자인 → ④ 실제 기능 연결이다. ①과 ②는 끝났고, ③을 이어 가고 있다.

- 색과 글꼴을 `app/globals.css`와 `app/layout.tsx`에 정했다. 배경은 크림색, 포인트는 퍼플하트 보라(`accent`)와 메이플(`maple`)이고, 빨강(`donate`)은 Donate 버튼에만 쓴다. `h1`과 `h2`는 Source Serif 4, 본문은 Geist다.
- 홈(`app/page.tsx`)의 아래쪽 섹션을 다시 배치했다. 서브페이지 9개는 `components/PageHeader.tsx`와 `components/PageSection.tsx`를 쓴다.
- `AGENTS.md`의 프로젝트 배경과 브랜치 설명을 업데이트해 현재 운영 중인 사이트와 이 저장소의 리뉴얼 사이트를 명확히 구분했다. 아직 커밋하지 않았다.

## 현재 상태

- 2026-12-08에 로컬 `dev`를 원격 `dev`(`6d80b1d`)에 맞춘 뒤(`git reset origin/dev`, 작업 파일은 그대로), 뉴스레터·스폰서·규칙·메모 변경을 로컬 커밋으로 올렸다. 아직 push하지 않았다. `staging`은 `9f2fa8d`다. `main`은 리뉴얼 사이트의 프로덕션 브랜치, `staging`은 공개 전 검토, `dev`는 개발자 작업용이다.
- 미리보기 주소는 https://purple-heart-project-git-dev-k-coding17s-projects.vercel.app 이다. 링크가 있으면 로그인 없이 열린다. 검색 엔진에는 노출되지 않는다.
- 커밋하지 않고 남겨 둔 미추적 파일: 쓰지 않게 된 API 방식 뉴스레터 코드(`app/api/newsletter/route.ts`, `lib/constant-contact.ts`, `scripts/constant-contact-auth.mjs`). 지울지 개발자가 정한다.
- 이번 히어로 작업 시 `127.0.0.1:3000`에 이미 실행 중인 로컬 개발 서버가 있었고 새 변경 사항이 반영되는 것을 확인했다.
- Vercel 팀 `k-coding17s-projects`의 Toolbar는 Pre-Production과 Production 모두 Off다. `purple-heart-project`도 둘 다 Off이고, Preview에 `VERCEL_PREVIEW_FEEDBACK_ENABLED=0`이 있다.

### 확인한 것과 못 한 것

- 신규 AI 안내를 작성하면서 Constant Contact 연동 코드가 추가된 로컬 상태에서 `npx tsc --noEmit`와 `npm run lint`가 통과했다. 이번 문서 작업에서 실제 가입, 브라우저, 배포는 다시 확인하지 않았다.
- 보고 기준 정리 후 원격 `dev`와 `staging` 커밋을 확인했다. `npx tsc --noEmit`, `npm run lint`, `git diff --check`가 통과했다.
- 인증 정보 변경 후 `npx tsc --noEmit`, `npm run lint`, `git diff --check`가 통과했다. 인증 정보는 배포된 데스크톱 브라우저에서 확인했다. 사용자 Chrome에서 Toolbar가 다시 나타나면 사이트에 내장된 Next.js 표시인지와 브라우저의 Vercel Toolbar 표시 상태를 구분한다.
- 히어로: 프레이밍은 로컬 브라우저 390·1440·1920px에서 화면으로 확인했고, 768px는 이미지 로딩과 프레임 위치를 계산값으로 확인했다. 리본 그라데이션 변경 후 1280·1920px에서 리본 전체와 왼쪽 글을 화면으로 확인했다. `npx tsc --noEmit`, `npm run lint`, `git diff --check`는 통과했다. 공개 `dev` 미리보기에서 최신 이미지와 그라데이션이 반영된 것을 확인했다.
- 가독성: 홈·About 데스크톱 화면과 계산된 글자 크기·색을 확인했다. 390px 폭, 실제 기기, 프로덕션 빌드는 보지 않았다.
- 기부 결제, 문의 전송, 문서 다운로드는 아직 연결하지 않았다. 뉴스레터 가입은 Constant Contact inline 폼으로 연결했다(로컬 화면 확인, 실제 가입 시험과 배포는 아직).
- 운영자 확인 대기 항목(사례 사진, 집계 연도, 86% 문구·배지 위치, Gallery/Governance 콘텐츠)은 그대로다.

## 소유자가 결정한 것

- 프로젝트는 PHP 운영자와 개발자(사용자) 두 사람이 진행한다. 운영자는 사용자와 가족처럼 가까운 사이이므로, 운영자에게 쓸 글은 편하고 따뜻한 말투로 쓰고 개발 용어는 쉽게 풀어 쓴다.
- 운영자용 보고서는 항상 영어로 작성한다. 개발자가 발송을 확인한 마지막 보고 이후에 완료한 작업부터 담고, 발송한 범위와 버전을 이 메모에 기록한다. 개발자가 다시 정리해 달라고 요청하면 이전 작업을 포함한다.
- AI는 매 작업 시작 때 `HANDOFF.md`를 읽고, 작업이 끝날 때 결과와 검증, 남은 일을 반영해 갱신한다. 메모는 한국어로 쓴다.
- 지금은 디자인 단계다. 실제 기능 연결은 별도 단계로 진행한다.
- 포인트 색은 퍼플하트 보라와 메이플이고, 빨강은 Donate 버튼에 쓴다. 기존 영어 문구를 바꾸려면 소유자의 요청이 있어야 한다.
- 방문자는 주로 30대 이상이라고 보고, 글 크기와 명암을 그에 맞춰 읽기 쉽게 유지한다.
- 커밋과 push는 소유자의 지시가 있을 때 진행한다.
- Vercel Toolbar는 미리보기와 공개 배포 모두 끄기로 했다.
- 뉴스레터(2026-12-08 운영자 통화, 개발자가 전달): PHP 뉴스레터는 원래 **Constant Contact**에서 관리하고 보내고 있었다. 운영자가 새 사이트의 뉴스레터 가입에 쓸 Constant Contact 임베드 링크나 연결 방법을 **이메일로 보내 주기로** 했다. 운영자가 inline 폼 안내 링크를 보냈고, 개발자가 2026-12-08에 **Constant Contact inline 폼을 붙이는 방식**으로 정했다. 새 가입자는 `Website Sign-up` 목록으로 간다(운영자 확인 필요).
- 지원자 정보 보존(같은 통화): 운영자는 **장학 프로그램 지원자와 Blue Chip 지원자의 정보를 보존하는 것이 매우 중요하다**고 했다. 현재 이 정보는 Wix의 Contacts와 폼 제출 기록에 있다(`PHP Application Form` 라벨 연락처, Old Forms의 지원서, Wix Forms의 `Blue Chip Form` 22건 등). Wix를 교체하거나 플랜을 정리하기 전에 이 데이터를 잃지 않을 방법을 정해야 한다. 지원서에는 군 복무 증명서 업로드 같은 민감한 자료도 있다.

## 소유자 확인 대기

이전 운영자 이메일에서 확인을 요청한 항목이다. 이번 업데이트 발송과 별도로 답변을 기다린다.

1. `Who We Serve`에 쓸 공개 승인된 사례 2~3개. 표시할 이름, 사용 가능한 사진, 짧은 이야기나 인용문이 필요하다.
2. 홈의 `260명 / Served since 2026`에서 2026년이 집계를 시작한 해인지 확인을 요청한 기록이 있다. 현재 `app/page.tsx`에 `Served since 2026`이 표시되며, `staging` 커밋 `9f2fa8d`에서도 이 변경을 확인했다.
3. 홈에서 86% 설명과 Charity Navigator·Candid 배지 위치를 그대로 둘지. 86%의 기준 연도는 `staging` 커밋 `9f2fa8d`와 현재 코드에 2025년으로 반영돼 있다.
4. Gallery의 2023·2024·2025 배송 사진, Governance의 공개용 이름·직책·사진과 문서 원본. 공개 전 `/privacy`와 `/terms`에 넣을 문장도 필요하다.
5. 새 문의 폼의 수신 주소(2026-11-23에 질문하기로 함). 현재 Wix 폼은 `Luther.Shealy@thepurpleheartproject.org`로만 보낸다. 같은 주소로 유지할지, `info@thepurpleheartproject.org`로 바꿀지, 둘 다로 보낼지 정해야 한다. `info@` 메일을 실제로 누가 읽는지도 함께 묻는다.

## 주의할 점

- 홈의 `app/page.tsx`를 디자인 기준으로 보고, 서브페이지에서는 `PageHeader`와 `PageSection`을 재사용한다.
- 색은 `app/globals.css` 토큰만 쓴다. 컴포넌트에 hex나 Tailwind 기본 회색을 쓰지 않는다. 어두운 띠의 보조 글은 `text-on-dark-muted`를 쓴다.
- 문의 폼, 기부 버튼, 뉴스 분류는 실제로 처리되지 않는다. 뉴스레터 가입은 Constant Contact inline 폼이 처리한다. 폼 문구·목록·감사 메시지는 Constant Contact의 `New Website - Home Page Sign-up` 폼에서 바꾼다. 같은 계정의 `Banner Form`은 사이트 CSS로 숨겨 두었다. 푸터의 `/privacy`와 `/terms`는 페이지가 없다.

## 다음에 할 만한 일

1. 로컬 커밋을 개발자 확인 후 `dev`에 push하고 미리보기를 확인한다. 실제 기기에서 가독성을 검토한다.
2. 운영자 답변이나 사진이 오면 `app/page.tsx`의 `veteranStories`부터 사례를 넣는다.
3. Gallery와 Governance의 실제 콘텐츠를 채운다.
4. 뉴스레터: 개발자 확인 후 실제 이메일로 한 번 가입해 `Website Sign-up` 목록에 들어가는지 확인하고, 시험 연락처를 정리할지 정한다. 배포 후 미리보기 주소에서도 확인한다. 쓰지 않는 API 방식 파일을 지울지 정한다. 운영자에게 받을 목록(`Website Sign-up`)이 맞는지 확인한다. 이후 문의 폼, 기부, 문서 다운로드 순으로 연결한다.
5. 도메인 전환 전에 기존 Wix 주소 리디렉트를 준비한다. 최소한 뉴스레터에 쓰인 `/2026-wall-of-heroes`, `/program-application`, `/application`, `/donate-new`, `/wall-of-heroes-main`.
6. 장학·Blue Chip 지원자 정보 보존 계획을 세운다. Wix에 있는 지원자 연락처와 폼 제출(업로드 파일 포함)을 어떻게 백업할지, 새 사이트의 지원서는 어디에 저장할지 정한다. Wix 교체 전에 반드시 끝낸다. 아직 내보내기(export)는 하지 않았다.
