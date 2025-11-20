import Button from './ui/Button';

export default function Hero() {
	return (
		<div className='lg:col-span-2 flex flex-col gap-8'>
			<img
				src='./src/assets/web-3-desktop.jpg'
				alt='hero-image'
			/>
			<div className='grid grid-cols-1 lg:grid-cols-2 gap-8'>
				<h2 className='text-preset-1'>The Bright Future of Web 3.0?</h2>
				<div className='flex gap-8 flex-col justify-between items-start'>
					<p className='text-navy-600 text-preset-6'>
						We dive into the next evolution of the web that claims to put the
						power of the platforms back into the hands of the people. But is it
						really fulfilling its promise?
					</p>
					<Button>Read More</Button>
				</div>
			</div>
		</div>
	);
}
