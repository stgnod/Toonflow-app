import { useState } from "react";
import { Check, Cpu, Plus, ShieldAlert, ShieldCheck, Wallet, X } from "lucide-react";
import { DramaProject, modelRouteTiers, StudioMember } from "../data/studioData";

interface CostBillingProps {
  walletBalance: number;
  projects: DramaProject[];
  members: StudioMember[];
  onUpdateMembers: (next: StudioMember[]) => void;
  onRecharge: (amount: number) => void;
}

export default function CostBilling({
  walletBalance,
  projects,
  members,
  onUpdateMembers,
  onRecharge,
}: CostBillingProps) {
  const [rechargeOpen, setRechargeOpen] = useState(false);
  const [rechargeAmount, setRechargeAmount] = useState<number>(10000);
  const [rechargeDone, setRechargeDone] = useState(false);

  const handleToggleMember = (id: string) => {
    onUpdateMembers(members.map((m) => (m.id === id ? { ...m, disabled: !m.disabled } : m)));
  };

  const handleLimitChange = (id: string, nextLimit: number) => {
    onUpdateMembers(
      members.map((m) => (m.id === id ? { ...m, dailyLimitCny: Math.max(50, nextLimit) } : m)),
    );
  };

  const handleConfirmRecharge = () => {
    onRecharge(rechargeAmount);
    setRechargeDone(true);
    setTimeout(() => {
      setRechargeDone(false);
      setRechargeOpen(false);
    }, 800);
  };

  const totalSpentMonth = members.reduce((sum, m) => sum + m.monthSpentCny, 0);

  return (
    <div className="space-y-6">
      {/* Top Wallet Hero Card */}
      <div className="rounded-3xl bg-gradient-to-r from-[#181612] via-[#121217] to-[#0e0e13] border border-[#e5a95c]/35 p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 text-[11.5px] fontMonoCode uppercase tracking-[0.18em] text-[#e5a95c]">
            <Wallet className="h-3.5 w-3.5" />
            <span>ENTERPRISE COMPUTE TREASURY</span>
          </div>
          <div className="mt-3 flex flex-wrap items-baseline gap-4">
            <span className="text-[38px] sm:text-[44px] font-light tracking-[-0.03em] text-[#f4f4f5] tabular-nums">
              ¥{walletBalance.toLocaleString("zh-CN", { minimumFractionDigits: 2 })}
            </span>
            <span className="text-[13px] text-[#a1a1aa] tabular-nums">
              本月团队累计消耗 ¥{totalSpentMonth.toLocaleString("zh-CN", { minimumFractionDigits: 1 })}
            </span>
          </div>
          <p className="mt-2 text-[13px] text-[#a1a1aa]">
            统一企业公账池计费，自动开具 6% 技术服务专票；上游 API 密钥全链路脱敏，杜绝个人私用。
          </p>
        </div>

        <button
          type="button"
          onClick={() => setRechargeOpen(true)}
          className="shrink-0 inline-flex items-center gap-2 rounded-full bg-[#f4f4f5] px-6 py-3 text-[13.5px] font-medium text-[#070709] hover:bg-white transition-colors self-start lg:self-auto"
        >
          <Plus className="h-4 w-4" />
          企业公账充值
        </button>
      </div>

      {/* Per-Drama ROI & Gross Margin Table */}
      <div className="cinemaCard rounded-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-white/[0.07]">
          <h2 className="text-[16px] font-medium text-[#f4f4f5]">单剧算力成本与毛利核算</h2>
          <p className="text-[12.5px] text-[#71717a] mt-0.5">
            自动汇总每部剧的 AI 抽卡实耗，对照承制报价实时监测净利润空间。
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/[0.06] text-[11.5px] fontMonoCode uppercase tracking-[0.08em] text-[#71717a]">
                <th className="py-3.5 px-6 font-normal">在制剧目</th>
                <th className="py-3.5 px-4 font-normal">已交付 / 总集数</th>
                <th className="py-3.5 px-4 font-normal text-right">单集承制报价</th>
                <th className="py-3.5 px-4 font-normal text-right">单集均耗</th>
                <th className="py-3.5 px-4 font-normal text-right">累计算力实耗</th>
                <th className="py-3.5 px-6 font-normal text-right">算力毛利率</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.05] text-[13.5px]">
              {projects.map((p) => {
                const avg = p.deliveredEpisodes > 0 ? p.spentCny / p.deliveredEpisodes : 0;
                const margin = ((p.quotePerEpisodeCny - avg) / p.quotePerEpisodeCny) * 100;
                return (
                  <tr key={p.id} className="hover:bg-white/[0.025]">
                    <td className="py-4 px-6">
                      <div className="font-medium text-[#f4f4f5]">{p.name}</div>
                      <div className="text-[11.5px] text-[#71717a]">{p.platform}</div>
                    </td>
                    <td className="py-4 px-4 fontMonoCode tabular-nums text-[#d4d4d8]">
                      {p.deliveredEpisodes} / {p.totalEpisodes} 集
                    </td>
                    <td className="py-4 px-4 text-right fontMonoCode tabular-nums text-[#a1a1aa]">
                      ¥{p.quotePerEpisodeCny}
                    </td>
                    <td className="py-4 px-4 text-right fontMonoCode tabular-nums text-[#e5a95c]">
                      ¥{avg.toFixed(1)}
                    </td>
                    <td className="py-4 px-4 text-right fontMonoCode tabular-nums text-[#f4f4f5]">
                      ¥{p.spentCny.toLocaleString()}
                    </td>
                    <td className="py-4 px-6 text-right fontMonoCode tabular-nums text-emerald-400">
                      {margin.toFixed(1)}%
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Team RBAC & Daily Quota Control */}
      <div className="cinemaCard rounded-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-white/[0.07]">
          <h2 className="text-[16px] font-medium text-[#f4f4f5]">
            岗位权限（RBAC）与单日算力熔断控制
          </h2>
          <p className="text-[12.5px] text-[#71717a] mt-0.5">
            成员当日算力触及红线自动熔断；人员离职可一键停权，资产与画布自动保留在企业空间。
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/[0.06] text-[11.5px] fontMonoCode uppercase tracking-[0.08em] text-[#71717a]">
                <th className="py-3.5 px-6 font-normal">成员与账号</th>
                <th className="py-3.5 px-4 font-normal">岗位角色</th>
                <th className="py-3.5 px-4 font-normal">单日熔断红线 (¥)</th>
                <th className="py-3.5 px-4 font-normal text-right">本月消耗</th>
                <th className="py-3.5 px-4 font-normal text-right">一次过审率</th>
                <th className="py-3.5 px-6 font-normal text-right">账号状态</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.05] text-[13.5px]">
              {members.map((m) => (
                <tr
                  key={m.id}
                  className={`transition-colors ${
                    m.disabled ? "opacity-50 bg-rose-950/10" : "hover:bg-white/[0.025]"
                  }`}
                >
                  <td className="py-4 px-6">
                    <div className="font-medium text-[#f4f4f5]">{m.name}</div>
                    <div className="text-[11.5px] fontMonoCode text-[#71717a]">
                      {m.account} · {m.lastActive}
                    </div>
                  </td>
                  <td className="py-4 px-4 text-[#d4d4d8]">{m.role}</td>
                  <td className="py-4 px-4">
                    <input
                      type="number"
                      step={50}
                      min={50}
                      value={m.dailyLimitCny}
                      disabled={m.disabled}
                      onChange={(e) => handleLimitChange(m.id, Number(e.target.value))}
                      className="w-28 rounded-lg bg-white/[0.05] border border-white/10 px-2.5 py-1.5 text-[13px] fontMonoCode text-[#f4f4f5] tabular-nums focus:outline-none focus:border-[#e5a95c]/60"
                    />
                  </td>
                  <td className="py-4 px-4 text-right fontMonoCode tabular-nums text-[#f4f4f5]">
                    ¥{m.monthSpentCny.toFixed(1)}
                  </td>
                  <td className="py-4 px-4 text-right fontMonoCode tabular-nums text-emerald-400">
                    {m.passRate.toFixed(1)}%
                  </td>
                  <td className="py-4 px-6 text-right">
                    <button
                      type="button"
                      onClick={() => handleToggleMember(m.id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] border transition-colors ${
                        m.disabled
                          ? "bg-rose-500/15 text-rose-400 border-rose-500/35"
                          : "bg-white/[0.04] text-[#d4d4d8] border-white/10 hover:border-rose-400/40"
                      }`}
                    >
                      {m.disabled ? (
                        <>
                          <ShieldAlert className="h-3.5 w-3.5" /> 已停权 · 恢复
                        </>
                      ) : (
                        <>
                          <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" /> 正常 · 停权
                        </>
                      )}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Desensitized Model Gateway Cards */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-[14px] font-medium text-[#f4f4f5]">
          <Cpu className="h-4 w-4 text-[#e5a95c]" />
          <span>企业算力网关业务档位（前端仅暴露业务档位，隔离上游渠道与密钥）</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {modelRouteTiers.map((tier) => (
            <div key={tier.id} className="cinemaCard rounded-2xl p-4 space-y-2.5">
              <div className="flex items-center justify-between text-[11px] fontMonoCode">
                <span className="text-[#71717a]">{tier.category}</span>
                <span className="text-[#e5a95c]">{tier.priceDisplay}</span>
              </div>
              <div className="text-[14.5px] font-medium text-[#f4f4f5]">{tier.businessLabel}</div>
              <div className="text-[11.5px] fontMonoCode text-[#71717a]">{tier.publicAlias}</div>
              <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between text-[11.5px] text-[#a1a1aa]">
                <span>{tier.upstreamStatus}</span>
                <span className="fontMonoCode">{tier.avgLatency}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recharge Modal */}
      {rechargeOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md">
          <div className="liquidGlassDark w-full max-w-[440px] rounded-3xl p-6 relative space-y-5">
            <button
              type="button"
              aria-label="关闭弹窗"
              onClick={() => setRechargeOpen(false)}
              className="absolute right-5 top-5 h-8 w-8 rounded-full bg-white/[0.06] flex items-center justify-center text-[#a1a1aa] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div>
              <div className="text-[11px] fontMonoCode uppercase tracking-[0.18em] text-[#e5a95c]">
                TREASURY RECHARGE
              </div>
              <h3 className="mt-1 text-[20px] font-medium text-[#f4f4f5]">企业公账算力充值</h3>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              {[5000, 10000, 30000].map((amt) => (
                <button
                  key={amt}
                  type="button"
                  onClick={() => setRechargeAmount(amt)}
                  className={`py-3 rounded-xl fontMonoCode text-[14px] border transition-colors tabular-nums ${
                    rechargeAmount === amt
                      ? "bg-[#e5a95c]/15 border-[#e5a95c] text-[#f4f4f5]"
                      : "bg-white/[0.04] border-white/10 text-[#a1a1aa] hover:text-white"
                  }`}
                >
                  ¥{amt.toLocaleString()}
                </button>
              ))}
            </div>

            {rechargeDone ? (
              <div className="rounded-xl bg-emerald-500/15 border border-emerald-500/35 p-3.5 flex items-center gap-2 text-[13px] text-emerald-400">
                <Check className="h-4 w-4" /> 已成功入账 ¥{rechargeAmount.toLocaleString()}
              </div>
            ) : (
              <button
                type="button"
                onClick={handleConfirmRecharge}
                className="w-full py-3 rounded-full bg-[#f4f4f5] text-[#070709] text-[13.5px] font-medium hover:bg-white"
              >
                确认入账 ¥{rechargeAmount.toLocaleString()}
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
