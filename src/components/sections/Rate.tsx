import { IoPersonCircleOutline } from "react-icons/io5";

export default function Rate() {
  return (
    <section
      className={`container xl:px-10 px-5 md:py-30 py-10  w-full grid lg:grid-cols-2 grid-cols-1`}
    >
      <div className={`flex flex-col pb-8`}>
        {" "}
        <h2 className={`sm:text-6xl text-4xl mb-20`}>
          Keputusan yang tepat anda memilih kami
        </h2>
        <button
          className={`bg-black rounded-4xl px-5 py-2 w-fit text-white font-extralight`}
        >
          lorem ipsum{" "}
        </button>
      </div>
      <div className={`rounded-3xl bg-cyan-50 p-6 `}>
        <h3
          className={`flex items-center justify-between text-3xl sm:mb-20 mb-10`}
        >
          Klien kami{" "}
          <span className={`flex`}>
            <IoPersonCircleOutline className={`text-5xl`} />
            <IoPersonCircleOutline className={`text-5xl`} />
            <IoPersonCircleOutline className={`text-5xl`} />
          </span>
        </h3>
        <span className={`text-2xl`}>
          12K+ <br /> <span className={`text-lg`}>Klien senang</span>
        </span>
      </div>
    </section>
  );
}
