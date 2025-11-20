export default function Link({ to, children, ...props }) {
	return (
		<a
			href={to ? to : '#'}
			{...props}
			className=' text-navy-600 hover:text-red-500 cursor-pointer transition-colors'
		>
			{children}
		</a>
	);
}
