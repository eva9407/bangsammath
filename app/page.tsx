'use client'; // 클라이언트 측 인터랙션을 지원하기 위해 사용합니다.

import { useState } from "react";

export default function Home() {
  // 코딩이 처음이신 선생님들을 위한 상태(State) 관리 예시입니다.
  // 이 버튼을 클릭하면 활성화되거나 숫자가 증가하는 등의 인터랙션을 쉽게 추가할 수 있습니다.
  const [clickedCount, setClickedCount] = useState(0);

  return (
    <div className="relative isolate overflow-hidden flex-1 flex flex-col justify-center">
      {/* 백그라운드 디자인 데코레이션 (Premium Gradient Blurs) */}
      <div
        className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80"
        aria-hidden="true"
      >
        <div
          className="relative left-[calc(50%-11rem)] aspect-1155/678 w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-20 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"
          style={{
            clipPath:
              'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
          }}
        />
      </div>

      {/* 메인 히어로 섹션 (Hero Section) */}
      <div className="mx-auto max-w-7xl px-6 pt-14 pb-20 sm:pt-28 sm:pb-32 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          {/* 배지 */}
          <div className="inline-flex items-center gap-x-2 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold leading-5 text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-400 border border-indigo-200/50 dark:border-indigo-800/50 mb-6 animate-fade-in">
            🚀 교실을 더 재미있게 만드는 방법
          </div>

          {/* 환영 문구 */}
          <h1 className="font-outfit text-4xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50 sm:text-6xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 bg-clip-text text-transparent dark:from-slate-50 dark:via-indigo-200 dark:to-slate-50">
            나만의 교육용 웹앱 만들기
          </h1>

          {/* 간단한 설명 */}
          <p className="mt-6 text-lg leading-8 text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            EduCraft Studio 템플릿에 오신 것을 환영합니다! 이 프로젝트는 코딩 초보자이신 선생님들도 
            자신만의 교구, 퀴즈, 타이머 등의 다양한 디지털 학습 도구를 직접 만들어 배포할 수 있도록 
            가장 단순하고 안전하게 구성된 Next.js 뼈대 코드입니다.
          </p>

          {/* 기능 추가를 위한 가짜(Placeholder) 버튼 */}
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <button
              onClick={() => setClickedCount((prev) => prev + 1)}
              className="group relative inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 p-0.5 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-indigo-500/20 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 dark:focus:ring-offset-slate-900 cursor-pointer"
            >
              <span className="relative rounded-[10px] bg-slate-900 px-6 py-3 transition-all duration-300 ease-in group-hover:bg-opacity-0">
                ✨ 새 기능 추가하기 {clickedCount > 0 && `(${clickedCount}번 클릭됨!)`}
              </span>
            </button>

            <a
              href="https://nextjs.org/docs"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold leading-6 text-slate-900 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
            >
              사용 가이드 읽기 <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>

        {/* 선생님들을 위한 추가 가이드 카드 영역 (Extensibility & Inspiration) */}
        <div className="mx-auto mt-20 max-w-5xl sm:mt-24">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
              💡 이런 기능을 직접 추가해 보세요!
            </h2>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              아래 예시 아이디어를 참고하여 나만의 멋진 교구를 완성해 보세요.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {/* 카드 1: 발표자 추첨기 */}
            <div className="relative flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 p-6 shadow-sm hover:shadow-md hover:border-slate-300 dark:hover:border-slate-700 transition-all duration-300">
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 dark:bg-indigo-950 text-xl">
                  🎯
                </div>
                <h3 className="mt-4 text-base font-semibold text-slate-900 dark:text-slate-50">발표자 추첨기</h3>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                  학생 이름을 입력하고 버튼을 누르면 랜덤으로 발표자를 선정해 주는 도구입니다.
                </p>
              </div>
              <div className="mt-6">
                <span className="inline-flex items-center text-xs font-medium text-indigo-600 dark:text-indigo-400">
                  구현 팁: Math.random() 사용
                </span>
              </div>
            </div>

            {/* 카드 2: 모둠 구성기 */}
            <div className="relative flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 p-6 shadow-sm hover:shadow-md hover:border-slate-300 dark:hover:border-slate-700 transition-all duration-300">
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-50 dark:bg-purple-950 text-xl">
                  👥
                </div>
                <h3 className="mt-4 text-base font-semibold text-slate-900 dark:text-slate-50">모둠 구성기</h3>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                  학생들을 원하는 수의 모둠으로 무작위 섞어서 나누어 주는 교구입니다.
                </p>
              </div>
              <div className="mt-6">
                <span className="inline-flex items-center text-xs font-medium text-purple-600 dark:text-purple-400">
                  구현 팁: 셔플(Shuffle) 알고리즘 활용
                </span>
              </div>
            </div>

            {/* 카드 3: 스톱워치 / 타이머 */}
            <div className="relative flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 p-6 shadow-sm hover:shadow-md hover:border-slate-300 dark:hover:border-slate-700 transition-all duration-300">
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-pink-50 dark:bg-pink-950 text-xl">
                  ⏱️
                </div>
                <h3 className="mt-4 text-base font-semibold text-slate-900 dark:text-slate-50">활동 타이머</h3>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                  모둠 활동이나 개별 과제 시간을 제한하고 알림음을 울려주는 시간 관리 도구입니다.
                </p>
              </div>
              <div className="mt-6">
                <span className="inline-flex items-center text-xs font-medium text-pink-600 dark:text-pink-400">
                  구현 팁: setInterval() 활용
                </span>
              </div>
            </div>
          </div>

          {/* 초보 선생님을 위한 가이드 코드 주석 예시 */}
          <div className="mt-12 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-100/50 dark:bg-slate-900/30 p-6">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-50 flex items-center gap-2">
              <span>💡</span> 코딩 멘토의 팁: 어떻게 코드를 수정하나요?
            </h3>
            <p className="mt-2 text-xs text-slate-600 dark:text-slate-400 leading-5">
              이 화면의 코드는 <code className="bg-slate-200 dark:bg-slate-800 px-1 py-0.5 rounded font-mono">app/page.tsx</code> 파일에 정의되어 있습니다. 
              새로운 기능을 추가하려면 해당 파일 안에서 원하는 React 컴포넌트나 상태(State)를 만들고 추가하시면 됩니다. 
              추가 중 궁금한 내용이나 막히는 부분이 생기면 언제든 질문해 주세요!
            </p>
          </div>
        </div>
      </div>

      {/* 우측 하단 데코레이션 Blur */}
      <div
        className="absolute inset-x-0 top-[calc(100%-13rem)] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[calc(100%-30rem)]"
        aria-hidden="true"
      >
        <div
          className="relative left-[calc(50%+3rem)] aspect-1155/678 w-[36.125rem] -translate-x-1/2 bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-20 sm:left-[calc(50%+36rem)] sm:w-[72.1875rem]"
          style={{
            clipPath:
              'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
          }}
        />
      </div>
    </div>
  );
}
