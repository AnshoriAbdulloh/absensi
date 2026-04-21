import { RiCustomerService2Fill, RiServiceLine } from "react-icons/ri";

export default function Service() {
  return (
    <section className={`w-full bg-cyan-50 py-10 flex flex-col items-center`}>
      <div className={`container xl:px-10 px-5 `}>
        <h3 className={`sm:text-6xl text-4xl text-center pb-5`}>
          Pelayanan Kami
        </h3>
        <div
          className={`bg-blue-medium sm:p-15 p-10 rounded-3xl max-w-200 w-full mx-auto`}
        >
          {" "}
          <div className={`flex gap-x-4 gap-y-10 place-items-center mb-4`}>
            <RiCustomerService2Fill
              className={`bg-white rounded-md box-content p-2 sm:text-5xl text-3xl shrink-0 self-start mt-2`}
            />
            <div className={`text-white sm:text-2xl text-[22px] `}>
              Konsultasi Mudah
              <p className={`sm:text-[15px] text-[14px]`}>
                Konsultasikan masalah anda dan kami akan arahkan dengan solusi
                yang tepat sesuai dengan yang anda inginkan.
              </p>
            </div>
          </div>
          <div className={` flex gap-x-4 gap-y-10 place-items-center`}>
            {" "}
            <RiServiceLine
              className={`bg-white rounded-md box-content p-2 sm:text-5xl text-3xl shrink-0 self-stretch mt-2`}
            />
            <div className={`text-white sm:text-2xl text-[22px]`}>
              Panduan Mahir
              <p className={`sm:text-[15px] text-[14px]`}>
                Kami akan pandu anda menyelesaikan masalah secara bertahap
                sampai anda tahu persis solusi dan pemecahan masalahnya, supaya
                anda dapat dengan mahir menggunakannya.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
