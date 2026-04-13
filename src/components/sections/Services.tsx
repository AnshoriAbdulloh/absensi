import Card from "../ui/Card";
import { RiFileListLine } from "react-icons/ri";
import { MdOutlinePlace } from "react-icons/md";
import { TbClockHour3 } from "react-icons/tb";

export default function Services() {
  return (
    <section className={`w-full bg-cyan-50 grid place-items-center`}>
      <div className={`lg:w-5xl md:w-3xl sm:w-160 w-[90%]`}>
        <h1 className={` text-center sm:text-6xl text-4xl py-4`}>
          Pelayanan Kami
        </h1>
        <div className={`flex flex-col gap-4 p-1 w-full`}>
          <Card>
            <div className={`flex gap-4 items-center mb-5`}>
              <span className={`text-2xl`}>Ketepatan Waktu</span>
              <TbClockHour3 size={80} className={``} />
            </div>
            <p>
              Dengan sistem ini absensi dapat tercatat secara realtime selama
              internet lancar
            </p>
            <a
              href=''
              className={`cursor-pointer bg-blue-soft px-5 py-2 rounded-2xl absolute bottom-8`}
            >{`See more >`}</a>
          </Card>
          <Card>
            <div className={`flex gap-4 items-center mb-5`}>
              <span className={`text-2xl`}>Pencatatan Rapi</span>
              <RiFileListLine size={80} className={``} />
            </div>
            <p>Pencatatan rapi dan terstruktur serta terbackup dengan aman</p>
            <a
              href=''
              className={`cursor-pointer bg-blue-soft px-5 py-2 rounded-2xl absolute bottom-8`}
            >{`See more >`}</a>
          </Card>
          <Card>
            <div className={`flex gap-4 items-center mb-5`}>
              <span className={`text-2xl`}>Akses Fleksibel</span>
              <MdOutlinePlace className={`text-4xl border`} />
            </div>
            <p>
              Pantau absensi diperangkat apapun dan dimanapun selama ada
              internet
            </p>
            <a
              href=''
              className={`cursor-pointer bg-blue-soft px-5 py-2 rounded-2xl absolute bottom-8`}
            >{`See more >`}</a>
          </Card>
        </div>
      </div>
    </section>
  );
}

// <section className={``}>
//   <h1 className={` text-center text-6xl py-4`}>Pelayanan Kami</h1>
//   <div className={`grid grid-cols-3 gap-4 p-1 w-full border-red-400`}>
//     <Card>
//       <div className={`flex gap-4 items-center mb-5`}>
//         <span className={`text-2xl`}>Ketepatan Waktu</span>
//         <TbClockHour3 size={80} className={``} />
//       </div>
//       <p>
//         Dengan sistem ini absensi dapat tercatat secara realtime selama
//         internet lancar
//       </p>
//       <a
//         href=''
//         className={`cursor-pointer bg-blue-soft px-5 py-2 rounded-2xl absolute bottom-8`}
//       >{`See more >`}</a>
//     </Card>
//     <Card>
//       <div className={`flex gap-4 items-center mb-5`}>
//         <span className={`text-2xl`}>Pencatatan Rapi</span>
//         <RiFileListLine size={80} className={``} />
//       </div>
//       <p>Pencatatan rapi dan terstruktur serta terbackup dengan aman</p>
//       <a
//         href=''
//         className={`cursor-pointer bg-blue-soft px-5 py-2 rounded-2xl absolute bottom-8`}
//       >{`See more >`}</a>
//     </Card>
//     <Card>
//       <div className={`flex gap-4 items-center mb-5`}>
//         <span className={`text-2xl`}>Akses Fleksibel</span>
//         <MdOutlinePlace size={80} className={``} />
//       </div>
//       <p>
//         Pantau absensi diperangkat apapun dan dimanapun selama ada
//         internet
//       </p>
//       <a
//         href=''
//         className={`cursor-pointer bg-blue-soft px-5 py-2 rounded-2xl absolute bottom-8`}
//       >{`See more >`}</a>
//     </Card>
//   </div>
// </section>
