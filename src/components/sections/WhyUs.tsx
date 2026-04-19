import Card from "../ui/Card";

import { RiFileListLine } from "react-icons/ri";
import { MdOutlinePlace } from "react-icons/md";
import { TbClockHour3 } from "react-icons/tb";

export default function WhyUs() {
  return (
    <section className={` w-full bg-cyan-50 grid place-items-center pb-10`}>
      <div className={`container xl:px-10 p-5 flex flex-col items-center `}>
        <h1 className={` text-center sm:text-6xl text-4xl py-10`}>
          Pelayanan Kami
        </h1>
        <div
          className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 md:gap-5 gap-3  `}
        >
          <Card className={``} Icon={TbClockHour3} heading={`Ketepatan Waktu`}>
            Waktu absensi akan dicatat secara langsung ke database dengan
            selisih waktu hanya sepersekian detik saja
          </Card>
          <Card className={``} Icon={RiFileListLine} heading='Pencatatan Rapi'>
            Absensi yang tercatat akan disimpan dalam bentuk tabel yang rapi,
            sehingga dapat dilihat dan dianalisa dengan mudah
          </Card>
          <Card
            className={``}
            Icon={RiFileListLine}
            heading='Ekspor data beragam'
          >
            Ekspor data dalam beberapa bentuk dengan mudah mulai dari .pdf,
            .exc, .doc, .sql dan lain lain.
          </Card>
          <Card
            className={``}
            Icon={MdOutlinePlace}
            heading='Akses Dimana Saja'
          >
            Web ini dapat diakses dimanapun dan kapanpun selama ada akses
            internet pada perangkat
          </Card>
        </div>
      </div>
    </section>
  );
}
