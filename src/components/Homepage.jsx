import Hero from './Hero';
import ArticleCard from './ArticleCard';
import Articles from './Articles';

export default function HomePage() {
	return (
		<div className='space-y-14 w-full'>
			<main className='grid grid-cols-1 lg:grid-cols-3 gap-8'>
				<Hero />
				<ArticleCard />
			</main>
			<section>
				<Articles />
			</section>
		</div>
	);
}
