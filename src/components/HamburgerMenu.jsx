import Link from './ui/Link';
import MenuClose from '/assets/menu-close.svg';

export default function HamburgerMenu({ links, setIsOpen }) {
	return (
		<div className='md:hidden fixed inset-0 w-full h-full bg-navy-950/50 animate-fade-in'>
			<div className='bg-white flex w-1/2 py-16 gap-21 h-full place-self-end flex-col px-8 animate-slide-in-right animate'>
				<button
					className='cursor-pointer self-end'
					onClick={() => setIsOpen(false)}
				>
					<img
						src={MenuClose}
						alt='close-mobile-menu'
					/>
				</button>
				<ul className='flex flex-col space-y-6 items-start justify-start '>
					{links.map(({ id, to, name }) => (
						<li
							className='text-preset-3'
							key={id}
						>
							<Link to={to}>
								<p className='text-navy-950 text-preset-6 hover:text-navy-600 transition-colors'>
									{name}
								</p>
							</Link>
						</li>
					))}
				</ul>
			</div>
		</div>
	);
}
