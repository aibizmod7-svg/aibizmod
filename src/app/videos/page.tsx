import type { Metadata } from 'next';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import StickyFooterLayout from '@/components/layout/StickyFooterLayout';

export const metadata: Metadata = {
	title: 'Videos | aibizmod',
	description: 'Watch videos from aibizmod.',
	alternates: { canonical: 'https://www.aibizmod.com/videos' },
};

export default function VideosPage() {
	return (
		<>
			<Navbar />
			<StickyFooterLayout footer={<Footer />}>
				<main className='min-h-[60vh] bg-navy px-6 py-16 text-white sm:py-20'>
					<div className='mx-auto max-w-5xl'>
						<p className='mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300'>
							Watch
						</p>
						<h1 className='mb-8 font-display text-4xl font-semibold tracking-tight sm:text-5xl'>
							Videos
						</h1>
						<div className='aspect-video w-full overflow-hidden rounded-xl border border-white/10 bg-black shadow-2xl'>
							<iframe
								src='https://www.youtube-nocookie.com/embed/ZlUh4N77uK4'
								title='aibizmod featured video'
								className='h-full w-full'
								allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share'
								referrerPolicy='strict-origin-when-cross-origin'
								allowFullScreen
							/>
						</div>
					</div>
				</main>
			</StickyFooterLayout>
		</>
	);
}
