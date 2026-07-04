import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "EduCraft Studio - 나만의 교육용 웹앱",
  description: "선생님과 학생을 위한 가장 쉬운 교육용 웹앱 만들기 템플릿",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ko"
      className={`${inter.variable} ${outfit.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-50 transition-colors duration-300">
        {/* 상단 헤더 (Header) */}
        <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/80 backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-950/80">
          <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
            {/* 서비스 로고 */}
            <div className="flex items-center gap-2">
              <a href="#" className="flex items-center gap-2 group">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 font-bold text-white shadow-lg shadow-indigo-500/20 group-hover:scale-105 transition-transform duration-300">
                  Edu
                </span>
                <span className="font-outfit text-xl font-bold tracking-tight bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent dark:from-indigo-400 dark:to-purple-400">
                  EduCraft
                </span>
              </a>
            </div>

            {/* 네비게이션 바 */}
            <nav className="hidden md:flex items-center gap-8">
              <a href="#" className="text-sm font-medium text-slate-600 hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-400 transition-colors">
                소개
              </a>
              <a href="#" className="text-sm font-medium text-slate-600 hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-400 transition-colors">
                학습 도구
              </a>
              <a href="#" className="text-sm font-medium text-slate-600 hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-400 transition-colors">
                템플릿
              </a>
              <a href="#" className="text-sm font-medium text-slate-600 hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-400 transition-colors">
                커뮤니티
              </a>
            </nav>

            {/* 헤더 우측 버튼 */}
            <div className="flex items-center gap-4">
              <a
                href="#"
                className="hidden sm:inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-900 transition-colors"
              >
                로그인
              </a>
              <a
                href="#"
                className="inline-flex items-center justify-center rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 dark:bg-indigo-500 dark:hover:bg-indigo-400 transition-all hover:shadow-md hover:scale-[1.02]"
              >
                무료로 시작하기
              </a>
            </div>
          </div>
        </header>

        {/* 메인 콘텐츠 영역 */}
        <main className="flex-1 flex flex-col">{children}</main>

        {/* 하단 푸터 (Footer) */}
        <footer className="w-full border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950 py-10 mt-auto">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-2">
                <span className="font-outfit text-lg font-bold tracking-tight bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent dark:from-indigo-400 dark:to-purple-400">
                  EduCraft Studio
                </span>
                <span className="text-xs text-slate-400 dark:text-slate-500">|</span>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  선생님들이 직접 만드는 코딩 교육 도구
                </p>
              </div>
              <div className="flex gap-6 text-sm text-slate-500 dark:text-slate-400">
                <a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">이용약관</a>
                <a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">개인정보처리방침</a>
                <a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">고객지원</a>
              </div>
            </div>
            <div className="mt-8 border-t border-slate-100 dark:border-slate-900 pt-6 text-center md:text-left">
              <p className="text-xs text-slate-400 dark:text-slate-500">
                &copy; {new Date().getFullYear()} EduCraft Studio. All rights reserved. 본 템플릿은 교육용 목적으로 자유롭게 배포 및 변경하여 사용하실 수 있습니다.
              </p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
