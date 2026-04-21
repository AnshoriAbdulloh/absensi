import type { ReactNode } from "react";
import type { IconType } from "react-icons";

interface CardProps {
  heading?: ReactNode;
  Icon?: IconType;
  children?: ReactNode;
  button?: ReactNode;
  className?: string;
}

export default function Card({
  heading,
  Icon,
  children,
  button,
  className = "",
}: CardProps) {
  return (
    <div
      className={`bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex flex-col transform transition duration-300! hover:-translate-y-2 ${className}`}
    >
      <div className='flex flex-col gap-3 mb-4'>
        {Icon && <Icon className={`text-4xl`} />}
        {heading && <h3 className='text-lg font-semibold'>{heading}</h3>}
      </div>

      <div className=' mb-4 text-[15px]'>{children}</div>

      {button && <div>{button}</div>}
    </div>
  );
}
