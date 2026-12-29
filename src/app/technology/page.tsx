import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import StickyFooterLayout from '@/components/layout/StickyFooterLayout';
import {
	ShieldCheck,
	CheckCircle2,
	ArrowRight,
	ExternalLink,
	Network,
	Lock,
	HelpCircle,
	ChevronDown,
} from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

export const metadata: Metadata = {
	title: 'GraphRAG & Knowledge Graph Architecture | aibizmod',
	description:
		'An overview of VeritasGraph, an open-source GraphRAG framework, covering knowledge graphs, retrieval, source attribution, and deployment considerations.',
	alternates: { canonical: 'https://www.aibizmod.com/technology' },
	openGraph: {
		title: 'GraphRAG & Knowledge Graph Architecture | aibizmod',
		description:
			'An overview of VeritasGraph, an open-source GraphRAG framework, covering knowledge graphs, retrieval, source attribution, and deployment considerations.',
		url: 'https://www.aibizmod.com/technology',
	},
};

const faqs = [
	{
		question: 'What is VeritasGraph?',
		layer1:
			'VeritasGraph is an open-source framework for knowledge-graph retrieval-augmented generation (GraphRAG).',
		layer2:
			'The project describes representing information as entities and relationships, then retrieving connected context for a query. This page summarizes the framework; it does not establish that aibizmod uses it in a production search or answer-generation system.',
	},
	{
		question: 'How can graph-based retrieval differ from vector retrieval?',
		layer1:
			'Vector retrieval ranks text passages by embedding similarity, while graph-based retrieval can use explicit entities and relationships to find connected context.',
		layer2:
			'The approaches can be combined, and neither is best for every corpus or question. Retrieval quality depends on source data, graph construction, models, and configuration; teams should evaluate representative queries against their own sources.',
	},
	{
		question: 'Can VeritasGraph run locally?',
		layer1:
			'The project describes local as well as cloud deployment options.',
		layer2:
			'Whether a deployment sends data externally depends on its model and embedding services, hosting, telemetry, and logging configuration. Review the actual network paths and applicable security requirements before using sensitive data.',
	},
	{
		question: 'How should teams assess source attribution?',
		layer1:
			'Check whether a retrieval system exposes source references that users can inspect for each answer.',
		layer2:
			'Attribution quality depends on what the system records and returns. Test whether citations point to relevant source passages and whether each answer claim is supported; a graph path alone does not prove that a generated statement is correct.',
	},
	{
		question: 'Does GraphRAG prevent hallucinations?',
		layer1:
			'No retrieval method guarantees that a language model will never produce unsupported statements.',
		layer2:
			'Retrieved context can help a model answer from known sources, but the model may still misread or go beyond that context. Validate outputs against source material and define behavior for questions the available data cannot answer.',
	},
];

const comparisonData = {
	headers: ['Architecture Dimension', 'Vector retrieval', 'Graph-based retrieval', 'Evaluation consideration'],
	rows: [
		[
			'Data Representation',
			'Text passages represented by embeddings',
			'Entities and relationships represented as a graph',
			'Choose a representation that fits the source data and query types',
		],
		[
			'Retrieval Mechanism',
			'Ranks passages by embedding similarity',
			'Can traverse relationships between connected entities',
			'Relevance depends on indexing, graph quality, and retrieval configuration',
		],
		[
			'Multi-Hop Reasoning',
			'May need additional retrieval or synthesis for facts across passages',
			'Can follow multiple graph relationships when those are represented',
			'Test multi-step questions against a representative source set',
		],
		[
			'Source Attribution',
			'May return passage or document references',
			'May expose graph relationships and source references',
			'Check that each reference supports the answer claim',
		],
		[
			'Hallucination Rate',
			'A language model may generate content beyond retrieved passages',
			'Graph context can inform generation but does not guarantee correctness',
			'Evaluate unsupported-answer handling and verify outputs',
		],
		[
			'Data Sovereignty',
			'Data handling depends on the selected services and configuration',
			'Local or cloud deployment options depend on implementation',
			'Review model calls, embeddings, hosting, telemetry, and logs',
		],
	],
};

const technologySchema = {
	'@context': 'https://schema.org',
	'@graph': [
		{
			'@type': 'TechArticle',
			'@id': 'https://www.aibizmod.com/technology#article',
			headline: 'GraphRAG and Knowledge-Graph Architecture',
			description:
				'An overview of VeritasGraph and graph-based retrieval, attribution, evaluation, and deployment considerations.',
			url: 'https://www.aibizmod.com/technology',
			datePublished: '2026-03-01T00:00:00+00:00',
			dateModified: '2026-12-17',
			author: {
				'@type': 'Person',
				name: 'Bibin Prathap',
				url: 'https://github.com/bibinprathap',
			},
			publisher: {
				'@type': 'Organization',
				name: 'aibizmod',
				url: 'https://www.aibizmod.com',
			},
			about: [
				{
					'@type': 'SoftwareApplication',
					name: 'VeritasGraph',
					applicationCategory: 'GraphRAG Knowledge Graph Framework',
					operatingSystem: 'Cross-platform',
					url: 'https://bibinprathap.github.io/VeritasGraph/index.html',
					sameAs: 'https://github.com/bibinprathap/VeritasGraph',
				},
				{
					'@type': 'Thing',
					name: 'GraphRAG',
					description: 'Knowledge Graph Retrieval-Augmented Generation',
				},
				{
					'@type': 'Thing',
					name: 'Graph retrieval',
					description: 'Retrieval using entities and relationships represented in a graph',
				},
			],
			isBasedOn: {
				'@type': 'SoftwareSourceCode',
				name: 'VeritasGraph',
				codeRepository: 'https://github.com/bibinprathap/VeritasGraph',
				url: 'https://bibinprathap.github.io/VeritasGraph/index.html',
				author: {
					'@type': 'Person',
					name: 'Bibin Prathap',
				},
			},
		},
		{
			'@type': 'FAQPage',
			'@id': 'https://www.aibizmod.com/technology#faq',
			mainEntity: faqs.map((faq) => ({
				'@type': 'Question',
				name: faq.question,
				acceptedAnswer: {
					'@type': 'Answer',
					text: `${faq.layer1} ${faq.layer2}`,
				},
			})),
		},
	],
};

export default function TechnologyPage() {
	return (
		<>
			<Navbar />
			<StickyFooterLayout footer={<Footer />}>
				<main className='bg-canvas text-ink min-h-screen'>
					{/* Embedded JSON-LD Schemas: TechArticle & FAQPage */}
					<script
						type='application/ld+json'
						dangerouslySetInnerHTML={{ __html: JSON.stringify(technologySchema) }}
					/>

					{/* Hero Section */}
					<section className='relative bg-[#0A1628] text-white pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden border-b border-white/10'>
						<div className='absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(34,211,238,0.12),transparent_50%)] pointer-events-none' />
						<div className='max-w-7xl mx-auto px-6 relative z-10'>
							<div className='inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-semibold tracking-wider uppercase bg-[#22D3EE]/10 text-[#22D3EE] border border-[#22D3EE]/25 mb-6'>
								<Network size={14} className='text-[#22D3EE]' />
								<span>Technology Architecture • GraphRAG</span>
							</div>

							<h1 className='font-display text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white max-w-4xl leading-[1.1] mb-6'>
								A Knowledge-Graph Approach to{' '}
								<span className='text-transparent bg-clip-text bg-gradient-to-r from-[#22D3EE] to-cyan-200'>
									Enterprise Retrieval
								</span>
							</h1>

							<p className='font-sans text-base sm:text-lg md:text-xl text-white/70 max-w-3xl leading-relaxed mb-8'>
								VeritasGraph is an open-source GraphRAG framework that represents information as
								entities and relationships. This overview explains graph-based retrieval, source
								attribution, evaluation, and deployment considerations.
							</p>

							<div className='flex flex-wrap items-center gap-4'>
								<a
									href='https://bibinprathap.github.io/VeritasGraph/index.html'
									target='_blank'
									rel='noopener noreferrer'
									className='inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-black bg-[#22D3EE] hover:bg-[#67e8f9] transition-colors shadow-lg shadow-[#22D3EE]/20'
								>
									Explore VeritasGraph Docs
									<ExternalLink size={16} />
								</a>
								<a
									href='https://github.com/bibinprathap/VeritasGraph'
									target='_blank'
									rel='noopener noreferrer'
									className='inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white bg-white/10 hover:bg-white/15 border border-white/15 transition-colors'
								>
									<FaGithub size={16} />
									VeritasGraph on GitHub
								</a>
							</div>
						</div>
					</section>

					{/* The Official VeritasGraph Attribution Block */}
					<section className='max-w-7xl mx-auto px-6 -mt-10 relative z-20'>
						<div className='p-8 sm:p-10 rounded-2xl bg-white border border-slate-200 shadow-xl shadow-slate-900/5 backdrop-blur-sm'>
							<div className='flex flex-col lg:flex-row lg:items-center justify-between gap-8'>
								<div className='max-w-3xl space-y-4'>
									<div className='inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-cyan-50 text-cyan-700 border border-cyan-200'>
										Framework Overview
									</div>

									<h2 className='font-display text-2xl sm:text-3xl font-bold text-slate-900'>
										About{' '}
										<a
											href='https://github.com/bibinprathap/VeritasGraph'
											target='_blank'
											rel='noopener noreferrer'
											className='text-cyan-600 hover:text-cyan-700 underline underline-offset-4 decoration-cyan-300'
										>
											VeritasGraph
										</a>{' '}
										— GraphRAG Framework
									</h2>

									<p className='font-sans text-base leading-relaxed text-slate-600'>
										VeritasGraph is an open-source{' '}
										<a
											href='https://github.com/bibinprathap/VeritasGraph'
											target='_blank'
											rel='noopener noreferrer'
											className='text-cyan-600 font-semibold hover:underline'
										>
											VeritasGraph
										</a>
										, <strong>GraphRAG knowledge-graph framework</strong>. Its project documentation describes
										using entities and relationships to retrieve connected context. A framework description
										does not establish a particular production integration or guarantee answer accuracy.
									</p>

									<ul className='grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2'>
										<li className='flex items-start gap-2.5 text-sm text-slate-700 font-medium'>
											<CheckCircle2 size={18} className='text-cyan-600 shrink-0 mt-0.5' />
											<span><strong>Source attribution</strong> as an evaluation criterion</span>
										</li>
										<li className='flex items-start gap-2.5 text-sm text-slate-700 font-medium'>
											<Network size={18} className='text-cyan-600 shrink-0 mt-0.5' />
											<span><strong>Knowledge graph</strong> entities and relationships</span>
										</li>
										<li className='flex items-start gap-2.5 text-sm text-slate-700 font-medium'>
											<Lock size={18} className='text-cyan-600 shrink-0 mt-0.5' />
											<span><strong>Deployment</strong> choices affect data handling</span>
										</li>
									</ul>
								</div>

								<div className='flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0 lg:w-64'>
									<a
										href='https://bibinprathap.github.io/VeritasGraph/index.html'
										target='_blank'
										rel='noopener noreferrer'
										className='inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 transition-colors shadow-sm'
									>
										<span>VeritasGraph docs</span>
										<ArrowRight size={15} />
									</a>
									<a
										href='https://github.com/bibinprathap/VeritasGraph'
										target='_blank'
										rel='noopener noreferrer'
										className='inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 border border-slate-200 transition-colors'
									>
										<FaGithub size={16} />
										<span>GitHub Repo</span>
									</a>
								</div>
							</div>
						</div>
					</section>

				{/* GraphRAG concepts */}
					<section className='max-w-7xl mx-auto px-6 pt-20'>
						<div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
							<div className='p-6 rounded-2xl bg-white border border-slate-200 shadow-sm'>
								<div className='text-3xl font-bold font-display text-cyan-600 mb-1'>Graph</div>
								<h3 className='text-sm font-bold text-slate-900 mb-2'>Connected data</h3>
								<p className='text-xs text-slate-600 leading-relaxed'>
									A graph represents entities and their relationships, which can help retrieve context connected across records when those relationships are modeled.
								</p>
							</div>
							<div className='p-6 rounded-2xl bg-white border border-slate-200 shadow-sm'>
								<div className='text-3xl font-bold font-display text-emerald-600 mb-1'>RAG</div>
								<h3 className='text-sm font-bold text-slate-900 mb-2'>Retrieval and generation</h3>
								<p className='text-xs text-slate-600 leading-relaxed'>
									Retrieved sources can inform generated responses, but the output still needs evaluation against the source material.
								</p>
							</div>
							<div className='p-6 rounded-2xl bg-white border border-slate-200 shadow-sm'>
								<div className='text-3xl font-bold font-display text-slate-900 mb-1'>Data</div>
								<h3 className='text-sm font-bold text-slate-900 mb-2'>Deployment choices</h3>
								<p className='text-xs text-slate-600 leading-relaxed'>
									Hosting, model services, embeddings, telemetry, and logs determine where data travels; review these paths for each implementation.
								</p>
							</div>
						</div>
					</section>

					{/* Comparison Section: Vector RAG vs. VeritasGraph GraphRAG */}
					<section className='max-w-7xl mx-auto px-6 py-16 md:py-24'>
						<div className='text-center max-w-3xl mx-auto mb-14'>
							<span className='text-xs font-bold uppercase tracking-[0.2em] text-cyan-600 mb-2 block'>
								Architectural Shift
							</span>
							<h2 className='font-display text-3xl sm:text-4xl font-bold text-slate-900'>
								Comparing retrieval approaches
							</h2>
							<p className='font-sans text-base text-slate-600 mt-4 leading-relaxed'>
								Vector retrieval ranks passages by similarity. Graph-based retrieval can represent entities
								and their relationships. Some systems combine both approaches; the right choice depends on
								the data, questions, and evaluation results.
							</p>
						</div>

						{/* Semantic HTML Comparison Table (Crawlable for Google AI Mode & Perplexity) */}
						<div className='overflow-x-auto rounded-2xl border border-slate-200 shadow-lg shadow-slate-900/5 bg-white mb-12'>
							<table className='w-full text-left text-sm text-slate-700'>
								<thead className='bg-slate-900 text-white text-xs uppercase tracking-wider'>
									<tr>
										{comparisonData.headers.map((header, idx) => (
											<th key={idx} scope='col' className='px-6 py-4 font-semibold'>
												{header}
											</th>
										))}
									</tr>
								</thead>
								<tbody className='divide-y divide-slate-100 bg-white'>
									{comparisonData.rows.map((row, rowIdx) => (
										<tr key={rowIdx} className='hover:bg-slate-50/70 transition-colors'>
											<td className='px-6 py-4 font-bold text-slate-900 bg-slate-50/40 whitespace-nowrap md:whitespace-normal'>
												{row[0]}
											</td>
											<td className='px-6 py-4 text-rose-800 bg-rose-50/30 font-medium'>
												{row[1]}
											</td>
											<td className='px-6 py-4 text-cyan-900 bg-cyan-50/40 font-semibold'>
												{row[2]}
											</td>
											<td className='px-6 py-4 text-slate-600 text-xs md:text-sm'>
												{row[3]}
											</td>
										</tr>
									))}
								</tbody>
							</table>
						</div>

						{/* Architectural Summary Cards */}
						<div className='grid grid-cols-1 md:grid-cols-2 gap-8'>
							{/* Traditional RAG */}
							<div className='p-8 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-5'>
								<div className='flex items-center justify-between'>
									<h3 className='font-display text-xl font-bold text-slate-900'>
										Traditional Vector RAG
									</h3>
									<span className='px-2.5 py-1 rounded-full text-xs font-semibold bg-rose-50 text-rose-600 border border-rose-200'>
										Passage similarity
									</span>
								</div>
								<p className='text-sm text-slate-600 leading-relaxed'>
									Represents passages with embeddings and ranks them by similarity to a query. Results depend
									on chunking, the embedding model, and retrieval configuration.
								</p>
								<ul className='space-y-3 text-sm text-slate-700'>
									<li className='flex items-start gap-2.5'>
										<span className='h-2 w-2 rounded-full bg-rose-500 mt-1.5 shrink-0' />
									<span><strong>Passage retrieval:</strong> Returns text segments selected by similarity.</span>
									</li>
									<li className='flex items-start gap-2.5'>
										<span className='h-2 w-2 rounded-full bg-rose-500 mt-1.5 shrink-0' />
									<span><strong>Context limits:</strong> Relevant facts may sit outside the retrieved passages.</span>
									</li>
									<li className='flex items-start gap-2.5'>
										<span className='h-2 w-2 rounded-full bg-rose-500 mt-1.5 shrink-0' />
									<span><strong>Validation:</strong> Generated claims should be checked against their cited sources.</span>
									</li>
								</ul>
							</div>

							{/* VeritasGraph GraphRAG */}
							<div className='p-8 rounded-2xl bg-gradient-to-b from-cyan-50/50 to-white border-2 border-cyan-500/30 shadow-md space-y-5 relative'>
								<div className='flex items-center justify-between'>
									<h3 className='font-display text-xl font-bold text-slate-900'>
										VeritasGraph GraphRAG
									</h3>
									<span className='px-2.5 py-1 rounded-full text-xs font-semibold bg-cyan-100 text-cyan-800 border border-cyan-300'>
										Relationship traversal
									</span>
								</div>
								<p className='text-sm text-slate-700 leading-relaxed'>
									Represents entities and relationships in a graph. Retrieval can follow connected paths
									when the relevant information has been modeled in that graph.
								</p>
								<ul className='space-y-3 text-sm text-slate-800 font-medium'>
									<li className='flex items-start gap-2.5'>
										<CheckCircle2 size={18} className='text-cyan-600 mt-0.5 shrink-0' />
									<span><strong>Connected context:</strong> Can retrieve along relationships present in the graph.</span>
									</li>
									<li className='flex items-start gap-2.5'>
										<CheckCircle2 size={18} className='text-cyan-600 mt-0.5 shrink-0' />
									<span><strong>Source references:</strong> Attribution depends on the data and system configuration.</span>
									</li>
									<li className='flex items-start gap-2.5'>
										<CheckCircle2 size={18} className='text-cyan-600 mt-0.5 shrink-0' />
									<span><strong>Evaluation:</strong> Measure retrieval relevance and answer support with test queries.</span>
									</li>
								</ul>
							</div>
						</div>
					</section>

					{/* 4-Stage Architecture Pipeline */}
					<section className='bg-[#0A1628] text-white py-20 md:py-28 border-t border-b border-white/10'>
						<div className='max-w-7xl mx-auto px-6'>
							<div className='text-center max-w-3xl mx-auto mb-16'>
								<span className='text-xs font-bold uppercase tracking-[0.2em] text-[#22D3EE] mb-2 block'>
									The Pipeline
								</span>
								<h2 className='font-display text-3xl sm:text-4xl font-bold text-white'>
									How Answers are Grounded in VeritasGraph
								</h2>
								<p className='font-sans text-base text-white/70 mt-4 leading-relaxed'>
									A typical GraphRAG workflow may include document processing, graph construction,
									retrieval, and answer generation. The details vary by implementation, and answer quality
									still depends on data, configuration, and output validation.
								</p>
							</div>

							<div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6'>
								{/* Step 1 */}
								<div className='p-6 rounded-2xl bg-white/[0.04] border border-white/10 space-y-3'>
									<div className='h-10 w-10 rounded-xl bg-[#22D3EE]/10 border border-[#22D3EE]/25 flex items-center justify-center text-[#22D3EE] font-display font-bold text-sm'>
										01
									</div>
									<h3 className='font-display text-lg font-semibold text-white'>
										Entity Extraction
									</h3>
									<p className='text-xs text-white/60 leading-relaxed'>
										Documents, databases, and APIs are parsed to extract discrete business entities,
										attributes, and relational assertions.
									</p>
								</div>

								{/* Step 2 */}
								<div className='p-6 rounded-2xl bg-white/[0.04] border border-white/10 space-y-3'>
									<div className='h-10 w-10 rounded-xl bg-[#22D3EE]/10 border border-[#22D3EE]/25 flex items-center justify-center text-[#22D3EE] font-display font-bold text-sm'>
										02
									</div>
									<h3 className='font-display text-lg font-semibold text-white'>
										Graph Construction
									</h3>
									<p className='text-xs text-white/60 leading-relaxed'>
										Entities are resolved into unified nodes and linked via directional edges,
										forming a rich semantic network across domains.
									</p>
								</div>

								{/* Step 3 */}
								<div className='p-6 rounded-2xl bg-white/[0.04] border border-white/10 space-y-3'>
									<div className='h-10 w-10 rounded-xl bg-[#22D3EE]/10 border border-[#22D3EE]/25 flex items-center justify-center text-[#22D3EE] font-display font-bold text-sm'>
										03
									</div>
									<h3 className='font-display text-lg font-semibold text-white'>
										Multi-Hop Reasoning
									</h3>
									<p className='text-xs text-white/60 leading-relaxed'>
										Queries traverse the graph structure across multi-hop relationships to gather
										interdependent contextual proof.
									</p>
								</div>

								{/* Step 4 */}
								<div className='p-6 rounded-2xl bg-white/[0.04] border border-white/10 space-y-3'>
									<div className='h-10 w-10 rounded-xl bg-[#22D3EE]/10 border border-[#22D3EE]/25 flex items-center justify-center text-[#22D3EE] font-display font-bold text-sm'>
										04
									</div>
									<h3 className='font-display text-lg font-semibold text-white'>
										Attributed Generation
									</h3>
									<p className='text-xs text-white/60 leading-relaxed'>
										Answers are formulated with strict grounding in the verified path, delivering
										transparent citations back to source documents.
									</p>
								</div>
							</div>
						</div>
					</section>

					{/* FAQ Section: AEO / GEO Optimized with Two-Layer Structure */}
					<section className='max-w-5xl mx-auto px-6 py-20 md:py-28'>
						<div className='text-center max-w-3xl mx-auto mb-14'>
							<span className='inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-cyan-50 text-cyan-700 border border-cyan-200 mb-3'>
								<HelpCircle size={14} />
								Architecture &amp; Implementation FAQ
							</span>
							<h2 className='font-display text-3xl sm:text-4xl font-bold text-slate-900'>
								Frequently Asked Questions on VeritasGraph &amp; GraphRAG
							</h2>
							<p className='font-sans text-base text-slate-600 mt-3 leading-relaxed'>
								Direct technical answers designed for enterprise architects, security compliance officers,
								and AI search citation discovery.
							</p>
						</div>

						<div className='space-y-4'>
							{faqs.map((faq, index) => (
								<details
									key={index}
									open={index === 0}
									className='group border border-slate-200 rounded-2xl bg-white p-6 transition-all duration-200 open:shadow-md open:border-cyan-200'
								>
									<summary className='flex cursor-pointer items-center justify-between font-display text-lg font-bold text-slate-900 list-none select-none'>
										<span>{faq.question}</span>
										<ChevronDown
											size={20}
											className='text-slate-400 transition-transform duration-200 group-open:rotate-180 group-open:text-cyan-600 shrink-0 ml-4'
										/>
									</summary>
									<div className='mt-4 pt-4 border-t border-slate-100 space-y-3 font-sans text-slate-600 text-sm sm:text-base leading-relaxed'>
										{/* Layer 1: Definitive Definition (wins top snippet citation) */}
										<p className='font-medium text-slate-900 bg-cyan-50/50 p-3.5 rounded-xl border border-cyan-100'>
											{faq.layer1}
										</p>
										{/* Layer 2: Technical Architecture Depth (wins multi-turn conversational exploration) */}
										<p className='text-slate-600 pl-1'>
											{faq.layer2}
										</p>
									</div>
								</details>
							))}
						</div>
					</section>

					{/* Enterprise Governance & Local Sovereignty */}
					<section className='max-w-7xl mx-auto px-6 pb-20 md:pb-28'>
						<div className='p-8 sm:p-12 rounded-3xl bg-slate-900 text-white relative overflow-hidden'>
							<div className='absolute -right-20 -bottom-20 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none' />
							<div className='relative z-10 max-w-3xl space-y-6'>
								<span className='inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase bg-cyan-500/10 text-[#22D3EE] border border-cyan-500/20'>
									<ShieldCheck size={14} />
									Deployment &amp; governance
								</span>
								<h2 className='font-display text-3xl sm:text-4xl font-bold leading-tight'>
										Deployment and data handling
								</h2>
								<p className='text-base text-slate-300 leading-relaxed'>
								The project describes local and cloud deployment options. Actual data flows depend on the
									selected hosting, model and embedding services, telemetry, and logging configuration.
								</p>

								<div className='grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2'>
									<div className='p-4 rounded-xl bg-white/5 border border-white/10'>
										<h4 className='font-semibold text-sm text-white mb-1'>Review network paths</h4>
										<p className='text-xs text-slate-400'>Check model, embedding, hosting, and telemetry connections in the actual deployment.</p>
									</div>
									<div className='p-4 rounded-xl bg-white/5 border border-white/10'>
										<h4 className='font-semibold text-sm text-white mb-1'>Map data handling</h4>
										<p className='text-xs text-slate-400'>Confirm what queries and source content are retained, logged, or sent to external services.</p>
									</div>
								</div>

								<div className='pt-4 flex flex-wrap items-center gap-4'>
									<Link
										href='/contact'
										className='inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-slate-900 bg-white hover:bg-slate-100 transition-colors shadow-sm'
									>
										Talk to an AI Architecture Specialist
										<ArrowRight size={15} />
									</Link>
									<Link
										href='/technology-ecosystem-integrators'
										className='inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-[#22D3EE] bg-[#22D3EE]/10 hover:bg-[#22D3EE]/20 border border-[#22D3EE]/30 transition-colors'
									>
										Explore technology ecosystem integrations
										<ArrowRight size={15} />
									</Link>
									<a
										href='https://bibinprathap.github.io/VeritasGraph/index.html'
										target='_blank'
										rel='noopener noreferrer'
										className='inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-[#22D3EE] bg-[#22D3EE]/10 hover:bg-[#22D3EE]/20 border border-[#22D3EE]/30 transition-colors'
									>
										Read VeritasGraph Documentation
										<ExternalLink size={15} />
									</a>
								</div>
							</div>
						</div>
					</section>
				</main>
			</StickyFooterLayout>
		</>
	);
}
