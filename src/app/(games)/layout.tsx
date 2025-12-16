import { House } from 'lucide-react';
import React from 'react';
import HouseIcon from '../components/svgs/houseIcon';
import NavBar from '../components/navbar';

export default function Gamelayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="px-2">
      <NavBar />
      {children}
    </div>
  );
}
