import { Divide } from 'lucide-react';
import { gameVersion } from '../index/utils';

export default function AboutGame() {
  return (
    <div className="w-fit gap-y-3 my-3 mx-auto">
      <table>
        <tbody>
          <tr className="  ">
            <td className="w-44 font-bold">Version</td>
            <td className="font-semibold">{gameVersion.toFixed(1)}</td>
          </tr>
          <tr className="  ">
            <td className="w-36 font-bold">Framework</td>
            <td className="font-semibold">Next.js</td>
          </tr>
          <tr className="  ">
            <td className="w-36 font-bold">Developer</td>
            <td className="font-semibold">Sujan Raj Shrestha</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
