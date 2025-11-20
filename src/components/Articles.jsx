import Article from './Article';
import data from '../../data.json';

export default function Articles() {
	return (
		<ul className='grid grid-cols-1  lg:grid-cols-3 gap-10'>
			{data.map(({ articleNumber, title, description, img }) => (
				<li key={articleNumber}>
					<Article
						key={articleNumber}
						articleNumber={articleNumber}
						title={title}
						description={description}
						img={img}
					/>
				</li>
			))}
		</ul>
	);
}
