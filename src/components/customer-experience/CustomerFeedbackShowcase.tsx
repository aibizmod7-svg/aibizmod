"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, MessageSquareText, Sparkles } from "lucide-react";

const prompts = [
	"What should we follow up on after a low recommendation score?",
	"What are customers saying about onboarding?",
	"Which support moments are driving repeat contact?",
];

export default function CustomerFeedbackShowcase() {
	const [score, setScore] = useState<number | null>(null);
	const [reason, setReason] = useState("");
	const [submitted, setSubmitted] = useState(false);
	const [prompt, setPrompt] = useState(1);
	const [showInsight, setShowInsight] = useState(false);

	return (
		<section className="border-y border-slate-200 bg-gradient-to-b from-white to-slate-50 px-5 py-16 sm:px-8 md:py-20">
			<div className="mx-auto max-w-6xl">
				<div className="mb-9 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
					<div className="max-w-2xl">
						<p className="text-xs font-bold uppercase tracking-[0.22em] text-cyan-700">Customer feedback, connected</p>
						<h2 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight text-slate-950 sm:text-4xl">
							Hear the signal.<br /><span className="text-cyan-700">Make the next move.</span>
						</h2>
						<p className="mt-3 max-w-xl text-sm leading-6 text-slate-600 sm:text-base">Collect feedback at the right moment, connect it to the customer record, and give your team a clear path to follow up.</p>
					</div>
					<Link href="/contact" className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full border border-cyan-200 bg-white px-5 text-sm font-semibold text-cyan-800 transition hover:border-cyan-400 hover:bg-cyan-50">
						Talk to our team <ArrowRight size={16} />
					</Link>
				</div>

				<div className="grid gap-5 lg:grid-cols-2">
					<div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-[0_14px_40px_rgba(15,23,42,0.05)] sm:p-7">
						<div className="mb-5 flex items-center gap-3">
							<span className="grid h-10 w-10 place-items-center rounded-xl bg-cyan-50 text-cyan-700"><MessageSquareText size={19} /></span>
							<div><h3 className="font-semibold text-slate-950">A quick customer pulse</h3><p className="text-sm text-slate-500">A sample post-support NPS check-in</p></div>
						</div>
						<div className="rounded-2xl border border-cyan-100 p-4 sm:p-5">
							<p className="text-sm font-medium text-slate-900">How likely are you to recommend AIBizMod to a colleague?</p>
							<div className="mt-4 grid grid-cols-6 gap-2 sm:grid-cols-11" role="group" aria-label="Choose a recommendation score">
								{Array.from({ length: 11 }, (_, value) => <button key={value} type="button" aria-pressed={score === value} onClick={() => { setScore(value); setSubmitted(false); }} className={`h-10 rounded-lg border text-sm font-medium transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-600 ${score === value ? "border-cyan-700 bg-cyan-700 text-white" : "border-slate-200 text-slate-700 hover:border-cyan-400 hover:bg-cyan-50"}`}>{value}</button>)}
							</div>
							<div className="mt-2 flex justify-between text-xs text-slate-500"><span>Not likely</span><span>Very likely</span></div>
							<label htmlFor="feedback-reason" className="mt-5 block text-sm font-medium text-slate-900">What&apos;s the main reason for your score? <span className="font-normal text-slate-500">(optional)</span></label>
							<textarea id="feedback-reason" value={reason} onChange={(event) => { setReason(event.target.value); setSubmitted(false); }} rows={2} placeholder="Share a little more..." className="mt-2 w-full resize-y rounded-xl border border-slate-200 px-3 py-2.5 text-sm text-slate-800 outline-none placeholder:text-slate-400 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100" />
							<div className="mt-3 flex flex-wrap items-center justify-between gap-3">
								<p aria-live="polite" className="text-xs text-slate-500">{submitted ? "Preview response recorded for this session." : "Preview only. Responses are not sent or stored."}</p>
								<button type="button" disabled={score === null} onClick={() => setSubmitted(true)} className="inline-flex h-10 items-center gap-2 rounded-full bg-slate-950 px-4 text-sm font-semibold text-white transition hover:bg-cyan-800 disabled:cursor-not-allowed disabled:opacity-40">{submitted && <Check size={15} />} {submitted ? "Recorded" : "Submit preview"}</button>
							</div>
						</div>
					</div>

					<div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-[0_14px_40px_rgba(15,23,42,0.05)] sm:p-7">
						<div className="mb-5 flex items-center gap-3">
							<span className="grid h-10 w-10 place-items-center rounded-xl bg-violet-50 text-violet-700"><Sparkles size={19} /></span>
							<div><h3 className="font-semibold text-slate-950">Explore feedback insights</h3><p className="text-sm text-slate-500">See how a team can turn a response into a follow-up</p></div>
						</div>
						<div className="flex min-h-[282px] flex-col rounded-2xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5">
							<label htmlFor="insight-prompt" className="text-xs font-semibold uppercase tracking-wide text-violet-700">Example team question</label>
							<select id="insight-prompt" value={prompt} onChange={(event) => { setPrompt(Number(event.target.value)); setShowInsight(false); }} className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm text-slate-800 outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-100">
								{prompts.map((question, index) => <option key={question} value={index}>{question}</option>)}
							</select>
							<button type="button" onClick={() => setShowInsight(true)} className="mt-3 inline-flex h-10 w-fit items-center gap-2 rounded-full bg-violet-700 px-4 text-sm font-semibold text-white transition hover:bg-violet-800">Explore example <ArrowRight size={15} /></button>
							<div className="mt-4 flex-1 rounded-xl border border-violet-100 bg-white p-4" aria-live="polite">
								{showInsight ? <><p className="text-xs font-semibold uppercase tracking-wide text-violet-700">Example follow-up</p><p className="mt-2 text-sm leading-6 text-slate-700">{prompt === 0 ? "Review low-score responses within one business day, check the linked ticket history, and assign an owner to close the loop." : prompt === 1 ? "Group onboarding comments by setup, training, and time-to-first-value. Route recurring friction to the customer success owner." : "Compare repeat contacts by topic and channel, then update routing or support guidance where the same issue resurfaces."}</p><p className="mt-2 text-xs text-slate-500">Illustrative guidance. No live survey data connected.</p></> : <p className="text-sm leading-6 text-slate-500">Choose a question to preview the kind of next step your team could take. This example uses no live customer data.</p>}
							</div>
						</div>
					</div>
				</div>
				<p className="mt-5 text-center text-xs text-slate-500">AIBizMod can configure survey triggers, CRM score logging, support routing, and reporting around your existing tools.</p>
			</div>
		</section>
	);
}
