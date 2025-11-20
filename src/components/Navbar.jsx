import HamburgerMenu from './HamburgerMenu';
import Link from './ui/Link';
import Menu from '/assets/menu.svg';
import Logo from '/assets/logo.svg';
import { useState } from 'react';

const links = [
	{
		id: 1,
		to: '#',
		name: 'Home',
	},
	{
		id: 2,
		to: '#',
		name: 'New',
	},
	{
		id: 3,
		to: '#',
		name: 'Popular',
	},
	{
		id: 4,
		to: '#',
		name: 'Trending',
	},
	{
		id: 5,
		to: '#',
		name: 'Categories',
	},
];

export default function Navbar() {
	const [isOpen, setIsOpen] = useState(false);

	return (
		<nav>
			<div className='flex justify-between items-center'>
				<img
					src={Logo}
					alt='brand-logo'
				/>
				<div>
					<ul className='hidden md:flex md:gap-8'>
						{links.map(({ id, to, name }) => (
							<li key={id}>
								<Link to={to}>{name}</Link>
							</li>
						))}
					</ul>
					<button onClick={() => setIsOpen((prev) => !prev)}>
						<img
							src={Menu}
							alt='hamburger-menu-icon'
							className='md:hidden cursor-pointer'
						/>
					</button>
				</div>
			</div>
			<div>
				{isOpen && (
					<HamburgerMenu
						links={links}
						setIsOpen={setIsOpen}
					/>
				)}
			</div>
		</nav>
	);
}
