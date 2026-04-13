import Office from "../../assets/img/office.png";

export default function Hero() {
  return (
    <section
      className={`grid md:grid-cols-2 grid-rows-2 md:h-[calc(100vh-56px)] lg:w-5xl md:w-3xl sm:w-160 w-[90%] border`}
    >
      <div className={`w-full h-full`}>
        <h1 className={`lg:text-8xl text-6xl mb-3`}>
          Lorem Ipsum Dolor Sit Amet
        </h1>
        <p className={` text-[15px] `}>
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Dignissimos
          fuga alias temporibus provident ipsam minus eum in! Ratione numquam
          voluptas, voluptates provident et vel assumenda suscipit in ut impedit
          natus.
        </p>
        <button className={`bg-blue-soft py-2 px-5 rounded-md mt-3`}>
          Get Strarted
        </button>
      </div>
      <img src={Office} alt='Work in Office' className={` my-auto`} />
    </section>
  );
}
