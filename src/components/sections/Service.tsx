import { RiCustomerService2Fill, RiServiceLine } from "react-icons/ri";

export default function Service() {
  return (
    <section className={`w-full bg-cyan-50 py-10 flex flex-col items-center`}>
      <div className={`container xl:px-10 px-5 `}>
        <h3 className={`sm:text-6xl text-4xl text-center pb-5`}>
          Pelayanan Kami
        </h3>
        <div
          className={`bg-blue-medium p-8 rounded-3xl max-w-200 w-full mx-auto grid grid-cols-[20%_80%] gap-y-10 place-items-center`}
        >
          <RiCustomerService2Fill
            className={`bg-white rounded-md box-content p-2 text-5xl`}
          />
          <div className={`text-white text-3xl `}>
            Konsultasi Mudah
            <p className={`text-[15px]`}>
              Konsultasikan masalah anda dan kami akan arahkan dengan solusi
              yang tepat sesuai dengan yang anda inginkan.
            </p>
          </div>
          <RiServiceLine
            className={`bg-white rounded-md box-content p-2 text-5xl`}
          />
          <div className={`text-white text-3xl `}>
            Panduan Mahir
            <p className={`text-[15px]`}>
              Kami akan pandu anda menyelesaikan masalah secara bertahap sampai
              anda tahu persis solusi dan pemecahan masalahnya, supaya anda
              dapat dengan mahir menggunakannya.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
