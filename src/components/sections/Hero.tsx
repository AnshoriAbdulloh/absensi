import Office from "../../assets/img/office.png";

export default function Hero() {
  return (
    <section
      className={`grid lg:grid-cols-2 grid-cols-1 md:h-[calc(100vh-56px)] container xl:px-10 px-5  `}
    >
      <div className={` flex flex-col my-auto  h-fit `}>
        <h1 className={`xl:text-8xl leading-none md:text-[86px] text-6xl mb-3`}>
          Lorem Ipsum Dolor Sit Amet
        </h1>
        <p className={` text-[15px] lg:text-lg sm:text-[16px]  `}>
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Dignissimos
          fuga alias temporibus provident ipsam minus eum in! Ratione numquam
          voluptas, voluptates provident et vel assumenda suscipit in ut impedit
          natus.
        </p>
        <button className={`bg-blue-soft py-2 px-5 mt-4 rounded-md w-fit`}>
          Get Strarted
        </button>
      </div>

      <img
        src={Office}
        alt='Hero Image'
        className={`w-full m-auto max-w-140 object-contain `}
      />
    </section>
  );
}
