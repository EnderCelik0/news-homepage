export default function Button({ children, ...props }) {
	return (
		<button
			className='hover:bg-navy-950 hover:text-white bg-red-500 text-navy-950 transition-colors py-2 px-8 text-preset-7 cursor-pointer'
			{...props}
		>
			{children.toUpperCase()}
		</button>
	);
}
