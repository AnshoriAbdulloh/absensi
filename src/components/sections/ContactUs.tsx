import {
  FaFacebook,
  FaGithub,
  FaInstagram,
  FaLinkedin,
  FaMapMarkerAlt,
  FaWhatsapp,
} from "react-icons/fa";
import { MdLocalPhone, MdOutlineMailOutline } from "react-icons/md";

export default function ContactUs() {
  return (
    <section className={`w-full bg-black text-white py-5 flex justify-center`}>
      <div className={`container xl:px-10 px-5 grid place-items-center`}>
        <div
          className={`grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-5 *:w-fit  w-fit`}
        >
          {" "}
          <div className={`flex flex-col`}>
            <address className={`not-italic space-y-2`}>
              <h3 className={`text-lg`}>Hubungi Kami</h3>
              <div className={`flex items-center gap-2`}>
                <MdOutlineMailOutline className={`text-xl -ml-0.5`} />
                <a
                  href='mailto:ahonk.hidroponik@gmail.com'
                  className={`hover:underline`}
                >
                  ahonk.hidroponik@gmail.com
                </a>
              </div>
              <div className={`flex items-center gap-2`}>
                <FaWhatsapp className={`text-xl -ml-0.5`} />
                <span>+62 345 6789 1011</span>
              </div>
              <div className={`flex items-center gap-2`}>
                <MdLocalPhone className={`text-xl -ml-0.5`} />
                <span>+62 121 3141 5161</span>
              </div>
            </address>
          </div>
          <div className={`flex flex-col`}>
            <address className={`not-italic space-y-2`}>
              <h3 className={`text-lg`}>Ikuti Kami</h3>
              <div className={`flex items-center gap-2`}>
                <FaGithub className={`text-xl -ml-0.5`} />
                <span>AnshoriAbdulloh</span>
              </div>
              <div className={`flex items-center gap-2`}>
                <FaLinkedin className={`text-xl -ml-0.5`} />
                <span>LinkedIn</span>
              </div>
              <div className={`flex items-center gap-2`}>
                <FaInstagram className={`text-xl -ml-0.5`} />
                <span>anshori_abd</span>
              </div>
              <div className={`flex items-center gap-2`}>
                <FaFacebook className={`text-xl -ml-0.5`} />
                <span>ahonk</span>
              </div>
            </address>
          </div>
          <div className={`flex flex-col`}>
            <address className={`not-italic space-y-2`}>
              <h3 className={`text-lg`}>Alamat</h3>
              <div className={`flex items-center gap-2`}>
                <FaMapMarkerAlt className={`text-xl -ml-0.5`} />
                <span>Probolinggo</span>
              </div>
              <div className={`flex items-center gap-2`}>
                <FaMapMarkerAlt className={`text-xl -ml-0.5`} />
                <span>Surabaya</span>
              </div>
              <div className={`flex items-center gap-2`}>
                <FaMapMarkerAlt className={`text-xl -ml-0.5`} />
                <span>Jakarta</span>
              </div>
            </address>
          </div>
        </div>
      </div>
    </section>
  );
}
