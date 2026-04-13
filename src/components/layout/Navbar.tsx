import { RiUserLine } from "react-icons/ri";

export default function Navbar() {
  return (
    <nav
      className={`sticky top-0 z-50 bg-white lg:w-5xl md:w-3xl sm:w-160 w-[90%] flex justify-between items-center border h-14`}
    >
      <h1>LOREM</h1>
      <ul className={`sm:flex hidden gap-4`}>
        <li>BERANDA</li>
        <li>TENTANG</li>
        <li>HUBUNGI KAMI</li>
      </ul>
      <RiUserLine
        size={22}
        className={`bg-blue-soft w-7 h-7 p-2 text-2xl font-dm_sans-medium box-content rounded-full flex items-center justify-center`}
      />
    </nav>
  );
}
