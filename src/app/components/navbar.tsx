'use client';
import { useRouter } from 'next/navigation';
import HouseSvg from './svgs/houseIcon';

export default function NavBar() {
  const router = useRouter();

  const handleHomeClick = () => {
    router.push('/');
  };
  const handleAboutClick = () => {
    router.push('/about');
  };
  return (
    <nav className="flex justify-between items-center bg-zinc-50">
      <div
        className="flex items-center hover:cursor-pointer"
        onClick={handleHomeClick}
      >
        <HouseSvg />
        <p className="text-blue-950 text-xl font-extrabold">Brick Gamify</p>
      </div>
      <p
        className="text-blue-950 text-xl font-extrabold hover:cursor-pointer"
        onClick={handleAboutClick}
      >
        About Game
      </p>
    </nav>
  );
}
