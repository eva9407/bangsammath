'use client';

import { useState, useEffect } from "react";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";

interface RollHistoryItem {
  id: string;
  dice1: number;
  dice2: number;
  sum: number;
  created_at: string;
}

export default function Home() {
  const [dice1, setDice1] = useState(3);
  const [dice2, setDice2] = useState(4);
  const [rolling, setRolling] = useState(false);
  const [history, setHistory] = useState<RollHistoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showConfigGuide, setShowConfigGuide] = useState(!isSupabaseConfigured);

  // Load history from Supabase or LocalStorage on mount
  useEffect(() => {
    async function fetchHistory() {
      if (!isSupabaseConfigured) {
        setLoading(false);
        // Load local storage fallback history if any exists
        const localHistory = localStorage.getItem("dice_history");
        if (localHistory) {
          try {
            setHistory(JSON.parse(localHistory));
          } catch (e) {
            console.error("Local history parsing failed", e);
          }
        }
        return;
      }

      try {
        const { data, error: dbError } = await supabase
          .from("dice_rolls")
          .select("*")
          .order("created_at", { ascending: false })
          .limit(20);

        if (dbError) throw dbError;
        setHistory(data || []);
      } catch (err: any) {
        console.error("Error fetching history:", err);
        setError("이전 기록을 불러오는데 실패했습니다.");
      } finally {
        setLoading(false);
      }
    }

    fetchHistory();
  }, []);

  // Handle Dice Rolling Action
  const handleRoll = async () => {
    if (rolling) return;
    setRolling(true);
    setError(null);

    // 1. Start Client-Side Shuffling Animation (rapidly change values)
    let shuffleCount = 0;
    const shuffleInterval = setInterval(() => {
      setDice1(Math.floor(Math.random() * 6) + 1);
      setDice2(Math.floor(Math.random() * 6) + 1);
      shuffleCount++;
      if (shuffleCount >= 8) {
        clearInterval(shuffleInterval);
      }
    }, 90);

    // 2. Generate Final Rolled Values
    const finalDice1 = Math.floor(Math.random() * 6) + 1;
    const finalDice2 = Math.floor(Math.random() * 6) + 1;
    const finalSum = finalDice1 + finalDice2;
    const timestamp = new Date().toISOString();

    // 3. Save result (Supabase DB or LocalStorage fallback)
    try {
      if (isSupabaseConfigured) {
        const { data, error: dbError } = await supabase
          .from("dice_rolls")
          .insert([
            {
              dice1: finalDice1,
              dice2: finalDice2,
              sum: finalSum,
            },
          ])
          .select();

        if (dbError) throw dbError;

        // Synchronize display update with animation completion (800ms)
        setTimeout(() => {
          setDice1(finalDice1);
          setDice2(finalDice2);
          setRolling(false);
          if (data && data[0]) {
            setHistory((prev) => [data[0], ...prev]);
          }
        }, 800);
      } else {
        // Save to LocalStorage for Demo Mode
        setTimeout(() => {
          setDice1(finalDice1);
          setDice2(finalDice2);
          setRolling(false);
          const demoItem: RollHistoryItem = {
            id: crypto.randomUUID(),
            dice1: finalDice1,
            dice2: finalDice2,
            sum: finalSum,
            created_at: timestamp,
          };
          const newHistory = [demoItem, ...history].slice(0, 50); // limit to last 50
          setHistory(newHistory);
          localStorage.setItem("dice_history", JSON.stringify(newHistory));
        }, 800);
      }
    } catch (err: any) {
      console.error("DB Insert Error:", err);
      // Fallback display even on save error
      setTimeout(() => {
        setDice1(finalDice1);
        setDice2(finalDice2);
        setRolling(false);
        setError("Supabase에 저장 실패 (데모 모드로 결과가 표시됩니다).");
        
        // Show locally for UX
        const fallbackItem: RollHistoryItem = {
          id: crypto.randomUUID(),
          dice1: finalDice1,
          dice2: finalDice2,
          sum: finalSum,
          created_at: timestamp,
        };
        setHistory((prev) => [fallbackItem, ...prev]);
      }, 800);
    }
  };

  // Clear History
  const handleClearHistory = async () => {
    if (!confirm("모든 기록을 삭제하시겠습니까?")) return;

    if (isSupabaseConfigured) {
      try {
        const { error: dbError } = await supabase
          .from("dice_rolls")
          .delete()
          .neq("id", "00000000-0000-0000-0000-000000000000"); // deletes all rows

        if (dbError) throw dbError;
        setHistory([]);
      } catch (err: any) {
        console.error("Error clearing database history:", err);
        setError("기록 삭제에 실패했습니다.");
      }
    } else {
      setHistory([]);
      localStorage.removeItem("dice_history");
    }
  };

  // Compute stats
  const totalRolls = history.length;
  const averageSum = totalRolls > 0 
    ? (history.reduce((acc, item) => acc + item.sum, 0) / totalRolls).toFixed(1) 
    : "0.0";
  
  // Calculate distribution of sums (2 to 12)
  const sumDistribution = Array.from({ length: 11 }).reduce<Record<number, number>>((acc, _, i) => {
    acc[i + 2] = 0;
    return acc;
  }, {});

  history.forEach(item => {
    if (sumDistribution[item.sum] !== undefined) {
      sumDistribution[item.sum]++;
    }
  });

  const maxFrequency = Math.max(...Object.values(sumDistribution), 1);

  return (
    <div className="relative isolate overflow-hidden flex-1 flex flex-col justify-start py-8 px-4 sm:px-6 lg:px-8">
      {/* Background Gradients */}
      <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80" aria-hidden="true">
        <div
          className="relative left-[calc(50%-11rem)] aspect-1155/678 w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-indigo-500 to-purple-500 opacity-20 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"
          style={{
            clipPath: 'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
          }}
        />
      </div>

      <div className="mx-auto max-w-4xl w-full flex-1 flex flex-col gap-6">
        {/* Header Dashboard section */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-200/60 dark:border-slate-800/60 pb-6">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight font-outfit bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 bg-clip-text text-transparent dark:from-slate-50 dark:via-indigo-200 dark:to-slate-50 sm:text-4xl">
              🎲 주사위 더블 롤러
            </h1>
            <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">
              두 개의 주사위를 굴려 랜덤한 합계를 생성하고 그 결과를 Supabase 데이터베이스에 저장합니다.
            </p>
          </div>

          {/* Connection Status Badge */}
          <div>
            {isSupabaseConfigured ? (
              <span className="inline-flex items-center gap-x-1.5 rounded-full bg-emerald-100 px-3 py-1.5 text-xs font-semibold text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-400 border border-emerald-200/50 dark:border-emerald-800/50 shadow-sm">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                Supabase 연결됨
              </span>
            ) : (
              <span className="inline-flex items-center gap-x-1.5 rounded-full bg-amber-100 px-3 py-1.5 text-xs font-semibold text-amber-800 dark:bg-amber-950/60 dark:text-amber-400 border border-amber-200/50 dark:border-amber-800/50 shadow-sm cursor-pointer" onClick={() => setShowConfigGuide(!showConfigGuide)}>
                <span className="h-2 w-2 rounded-full bg-amber-500" />
                데모 모드 (DB 미연결)
              </span>
            )}
          </div>
        </div>

        {/* Error Message banner */}
        {error && (
          <div className="rounded-xl bg-red-50 dark:bg-red-950/30 p-4 border border-red-200/50 dark:border-red-800/50 flex items-center justify-between">
            <div className="flex gap-2">
              <span className="text-red-600 dark:text-red-400">⚠️</span>
              <p className="text-sm text-red-800 dark:text-red-300 font-medium">{error}</p>
            </div>
            <button className="text-red-500 hover:text-red-700 text-sm font-bold ml-2" onClick={() => setError(null)}>
              ✕
            </button>
          </div>
        )}

        {/* Supabase Configuration Guide (Toggled by clicking amber badge or default open) */}
        {!isSupabaseConfigured && showConfigGuide && (
          <div className="rounded-2xl border border-amber-200 dark:border-amber-800/60 bg-amber-50/50 dark:bg-amber-950/20 p-5 shadow-sm">
            <div className="flex items-center justify-between border-b border-amber-200/50 dark:border-amber-800/30 pb-3 mb-3">
              <h3 className="text-sm font-bold text-amber-800 dark:text-amber-300 flex items-center gap-2">
                <span>💡</span> 1분 완성! Supabase 클라우드 데이터베이스 연동하기
              </h3>
              <button className="text-amber-600 hover:text-amber-800 text-xs font-medium" onClick={() => setShowConfigGuide(false)}>
                닫기 ✕
              </button>
            </div>
            <ol className="list-decimal list-inside text-xs text-amber-900/80 dark:text-amber-300/80 space-y-2 leading-5">
              <li>
                <strong className="text-amber-950 dark:text-amber-200">데이터베이스 테이블 생성</strong>: 
                프로젝트 루트에 생성된 <code className="bg-amber-100 dark:bg-amber-950 px-1.5 py-0.5 rounded font-mono">supabase_schema.sql</code> 파일의 쿼리문을 복사하여 Supabase 대시보드 <strong>SQL Editor</strong>에 붙여넣고 실행(Run)하세요.
              </li>
              <li>
                <strong className="text-amber-950 dark:text-amber-200">환경 변수 설정</strong>:
                <code className="bg-amber-100 dark:bg-amber-950 px-1.5 py-0.5 rounded font-mono">.env.local.example</code> 파일을 복사하여 <code className="bg-amber-100 dark:bg-amber-950 px-1.5 py-0.5 rounded font-mono">.env.local</code> 파일을 만든 후, 본인의 Supabase URL과 Anon Key를 입력하세요.
              </li>
              <li>
                <strong className="text-amber-950 dark:text-amber-200">Vercel 호스팅</strong>:
                Vercel 프로젝트 환경 변수(Environment Variables) 설정에도 동일한 변수명을 입력하면 배포본에서도 실시간 저장이 가능해집니다!
              </li>
            </ol>
          </div>
        )}

        {/* Main Roller Play Area */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
          {/* Dice Board Container (3 columns equivalent) */}
          <div className="md:col-span-3 flex flex-col justify-between items-center rounded-3xl bg-white/50 dark:bg-slate-900/50 border border-slate-200/70 dark:border-slate-800/70 p-8 sm:p-10 shadow-lg backdrop-blur-xl">
            <div className="text-center mb-6">
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                Dice Roller Simulator
              </span>
              <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
                버튼을 누르면 화려한 회전과 함께 무작위 숫자가 결정됩니다.
              </p>
            </div>

            {/* Visual Dice Display */}
            <div className="flex gap-8 sm:gap-12 my-6">
              <Dice value={dice1} rolling={rolling} animationClass="animate-dice-1" />
              <Dice value={dice2} rolling={rolling} animationClass="animate-dice-2" />
            </div>

            {/* Sum Result Indicator */}
            <div className="my-6 text-center">
              <div className="inline-flex flex-col items-center justify-center">
                <span className="text-xs font-medium text-slate-400 dark:text-slate-500">두 눈의 합계</span>
                <span className={`text-5xl font-black font-outfit mt-1.5 transition-all duration-300 ${rolling ? 'opacity-30 scale-75' : 'scale-100 text-indigo-600 dark:text-indigo-400 drop-shadow-[0_0_12px_rgba(99,102,241,0.2)]'}`}>
                  {rolling ? "?" : dice1 + dice2}
                </span>
              </div>
            </div>

            {/* Roll Trigger Button */}
            <button
              onClick={handleRoll}
              disabled={rolling}
              className={`w-full group relative inline-flex items-center justify-center rounded-2xl p-0.5 text-base font-bold shadow-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer ${
                rolling 
                  ? 'opacity-70 cursor-not-allowed scale-100 bg-slate-200 dark:bg-slate-800' 
                  : 'bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 hover:scale-[1.02] hover:shadow-indigo-500/20'
              }`}
            >
              <span className={`w-full text-center rounded-[14px] px-8 py-4 transition-all duration-300 ease-in font-outfit tracking-wide ${
                rolling 
                  ? 'bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500' 
                  : 'bg-slate-900 text-white group-hover:bg-opacity-0'
              }`}>
                {rolling ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin h-5 w-5 text-indigo-500" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    주사위 굴리는 중...
                  </span>
                ) : "🎲 주사위 굴리기 (Roll)"}
              </span>
            </button>
          </div>

          {/* Quick Statistics Area (2 columns equivalent) */}
          <div className="md:col-span-2 flex flex-col gap-6">
            {/* Stats Dashboard Card */}
            <div className="rounded-3xl bg-white/50 dark:bg-slate-900/50 border border-slate-200/70 dark:border-slate-800/70 p-6 shadow-lg backdrop-blur-xl">
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-50 mb-4 flex items-center gap-2">
                <span>📊</span> 통계 요약
              </h3>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-2xl bg-indigo-50/50 dark:bg-indigo-950/20 border border-indigo-100/50 dark:border-indigo-900/30 p-4">
                  <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 block">총 굴린 횟수</span>
                  <span className="text-2xl font-extrabold text-indigo-600 dark:text-indigo-400 mt-1 block">
                    {totalRolls}회
                  </span>
                </div>
                <div className="rounded-2xl bg-purple-50/50 dark:bg-purple-950/20 border border-purple-100/50 dark:border-purple-900/30 p-4">
                  <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 block">합계 평균</span>
                  <span className="text-2xl font-extrabold text-purple-600 dark:text-purple-400 mt-1 block">
                    {averageSum}
                  </span>
                </div>
              </div>

              {/* Distribution Chart */}
              {totalRolls > 0 && (
                <div className="mt-6 border-t border-slate-200/60 dark:border-slate-800/60 pt-4">
                  <span className="text-xs font-bold text-slate-400 dark:text-slate-500 block mb-3">
                    합계별 분포도 (Distribution)
                  </span>
                  <div className="flex items-end justify-between gap-1 h-24 pt-2">
                    {Object.entries(sumDistribution).map(([sumVal, count]) => {
                      const heightPercent = (count / maxFrequency) * 100;
                      return (
                        <div key={sumVal} className="flex-1 flex flex-col items-center group relative">
                          {/* Tooltip */}
                          <div className="absolute bottom-full mb-1 bg-slate-900 text-white text-[10px] py-0.5 px-1.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-10 font-bold">
                            {count}회
                          </div>
                          {/* Bar */}
                          <div 
                            className="w-full bg-indigo-500/30 group-hover:bg-indigo-500 dark:bg-indigo-400/20 dark:group-hover:bg-indigo-400 rounded-t-sm transition-all duration-300"
                            style={{ height: `${Math.max(heightPercent, 4)}%` }}
                          />
                          {/* Sum label */}
                          <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 mt-1.5 font-outfit">
                            {sumVal}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* System Info Banner */}
            <div className="rounded-3xl bg-slate-100/40 dark:bg-slate-900/20 border border-slate-200/40 dark:border-slate-800/40 p-5">
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                💡 데이터 보존 안내
              </span>
              <p className="text-xs text-slate-400 dark:text-slate-500 leading-5 mt-1.5">
                {isSupabaseConfigured 
                  ? "현재 Supabase 데이터베이스에 기록이 실시간으로 저장되고 있습니다. 브라우저를 새로고침하거나 기기를 변경해도 안전하게 유지됩니다."
                  : "현재는 로컬 데모 모드입니다. 연동을 마친 뒤에는 전 세계 어디서든 영구적으로 조회 가능한 실시간 원격 데이터베이스로 작동하게 됩니다."}
              </p>
            </div>
          </div>
        </div>

        {/* Roll History Logger Table */}
        <div className="rounded-3xl bg-white/50 dark:bg-slate-900/50 border border-slate-200/70 dark:border-slate-800/70 p-6 sm:p-8 shadow-lg backdrop-blur-xl mt-4">
          <div className="flex items-center justify-between pb-4 border-b border-slate-200/60 dark:border-slate-800/60 mb-6">
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-50 flex items-center gap-2">
              <span>📜</span> 최근 주사위 기록 리스트
            </h3>
            
            {history.length > 0 && (
              <button 
                onClick={handleClearHistory}
                className="text-xs font-semibold text-red-500 hover:text-red-700 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/20 px-3 py-1.5 rounded-lg border border-red-200/30 transition-all cursor-pointer"
              >
                전체 삭제
              </button>
            )}
          </div>

          {loading ? (
            <div className="py-12 flex flex-col items-center justify-center gap-3">
              <svg className="animate-spin h-8 w-8 text-indigo-500" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              <span className="text-xs font-semibold text-slate-400 dark:text-slate-500">기록 불러오는 중...</span>
            </div>
          ) : history.length === 0 ? (
            <div className="py-16 text-center text-slate-400 dark:text-slate-500">
              <span className="text-4xl block mb-3">🎲</span>
              <p className="text-sm font-semibold">아직 주사위를 굴린 기록이 없습니다.</p>
              <p className="text-xs text-slate-400 mt-1">주사위 굴리기 버튼을 눌러 첫 번째 결과를 기록해보세요!</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200/40 dark:border-slate-800/40 text-xs text-slate-400 dark:text-slate-500 font-bold">
                    <th className="pb-3 font-semibold">순서</th>
                    <th className="pb-3 font-semibold">주사위 1</th>
                    <th className="pb-3 font-semibold">주사위 2</th>
                    <th className="pb-3 font-semibold">합계</th>
                    <th className="pb-3 font-semibold text-right">기록 시간</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100/50 dark:divide-slate-900/50 text-sm">
                  {history.map((item, index) => {
                    const formattedTime = new Date(item.created_at).toLocaleString("ko-KR", {
                      month: "short",
                      day: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                      second: "2-digit"
                    });
                    
                    return (
                      <tr key={item.id} className="group hover:bg-slate-50/50 dark:hover:bg-slate-900/30 transition-colors">
                        <td className="py-3.5 text-xs text-slate-400 dark:text-slate-500 font-mono">
                          #{history.length - index}
                        </td>
                        <td className="py-3.5">
                          <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200/50 dark:border-slate-700/50 font-bold text-slate-700 dark:text-slate-300 font-outfit shadow-sm">
                            {item.dice1}
                          </span>
                        </td>
                        <td className="py-3.5">
                          <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200/50 dark:border-slate-700/50 font-bold text-slate-700 dark:text-slate-300 font-outfit shadow-sm">
                            {item.dice2}
                          </span>
                        </td>
                        <td className="py-3.5">
                          <span className="inline-flex items-center gap-1 font-bold text-indigo-600 dark:text-indigo-400 font-outfit">
                            {item.sum}
                          </span>
                        </td>
                        <td className="py-3.5 text-right text-xs text-slate-400 dark:text-slate-500 font-mono font-medium">
                          {formattedTime}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Decorative Blur Bottom Right */}
      <div className="absolute inset-x-0 top-[calc(100%-13rem)] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[calc(100%-30rem)]" aria-hidden="true">
        <div
          className="relative left-[calc(50%+3rem)] aspect-1155/678 w-[36.125rem] -translate-x-1/2 bg-gradient-to-tr from-indigo-500 to-purple-500 opacity-20 sm:left-[calc(50%+36rem)] sm:w-[72.1875rem]"
          style={{
            clipPath: 'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
          }}
        />
      </div>
    </div>
  );
}

// Sub-component for individual dice visual representations
function Dice({ value, rolling, animationClass }: { value: number; rolling: boolean; animationClass: string }) {
  // Dot layout configurations mapped for 3x3 Grid cells (0-8)
  const dotLayouts: Record<number, number[]> = {
    1: [4],
    2: [0, 8],
    3: [0, 4, 8],
    4: [0, 2, 6, 8],
    5: [0, 2, 4, 6, 8],
    6: [0, 2, 3, 5, 6, 8],
  };

  const dots = dotLayouts[value] || [];

  return (
    <div
      className={`relative w-24 h-24 sm:w-28 sm:h-28 bg-gradient-to-br from-white to-slate-50 dark:from-slate-800 dark:to-slate-900 border border-slate-200/80 dark:border-slate-700/80 rounded-2xl shadow-lg shadow-indigo-500/5 dark:shadow-none flex items-center justify-center p-4 transition-transform duration-300 select-none ${
        rolling ? animationClass : ""
      }`}
      style={{ transformStyle: "preserve-3d" }}
    >
      {/* 3D Dice Face */}
      <div className="grid grid-cols-3 grid-rows-3 gap-2.5 w-full h-full">
        {Array.from({ length: 9 }).map((_, idx) => {
          const isDotActive = dots.includes(idx);
          return (
            <div key={idx} className="flex items-center justify-center">
              {isDotActive && (
                <span className="w-3.5 h-3.5 sm:w-4 sm:h-4 bg-indigo-600 dark:bg-indigo-400 rounded-full shadow-inner animate-fade-in" />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
