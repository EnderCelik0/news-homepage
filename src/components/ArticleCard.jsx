export default function ArticleCard() {
	return (
		<article className='bg-navy-950 gap-2 flex flex-col py-4 px-6 '>
			<h2 className='text-gold-400 text-preset-3'>NEW</h2>
			<ul>
				{data.map(({ id, title, description }) => (
					<li
						key={id}
						className='cursor-pointer py-8 border-b border-navy-600 last:border-none'
					>
						<h3 className='text-preset-4 text-white hover:text-gold-400'>
							{title}
						</h3>
						<p className='text-preset-6 text-grey-300'>{description}</p>
					</li>
				))}
			</ul>
		</article>
	);
}

const data = [
	{
		id: 1,
		title: 'Hydrogen VS Electric Cars',
		description: 'Will hydrogen-fueled cars ever catch up to EVs?',
	},
	{
		id: 2,
		title: 'The Downsides of AI Artistry',
		description:
			'What are the possible adverse effects of on-demand AI image generation?',
	},
	{
		id: 3,
		title: 'Is VC Funding Drying Up?',
		description:
			'Private funding by VC firms is down 50% YOY. We take a look at what that means.',
	},
];
