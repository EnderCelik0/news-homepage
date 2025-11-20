export default function Article({ articleNumber, title, description, img }) {
	return (
		<article className='flex gap-6 items-center group cursor-pointer'>
			{img && (
				<img
					src={img}
					alt={`article-${articleNumber} image`}
					className='max-h-32'
				/>
			)}
			<div className='flex flex-col justify-start gap-2'>
				<h2 className='text-preset-3 text-red-500'>{articleNumber}</h2>
				<h2 className='text-preset-5 text-navy-950 group-hover:text-red-500'>
					{title}
				</h2>
				<p className='text-preset-6 text-navy-600'>{description}</p>
			</div>
		</article>
	);
}
