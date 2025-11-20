import HomePage from './components/Homepage';
import Navbar from './components/Navbar';

function App() {
	return (
		<div className='text-amber-500 mx-auto  max-w-6xl flex flex-col gap-16 p-4'>
			<Navbar />
			<HomePage />
		</div>
	);
}

export default App;
