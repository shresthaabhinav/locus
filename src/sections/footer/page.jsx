import { TfiEmail } from "react-icons/tfi";
import { FiPhone } from "react-icons/fi";
import { MdOutlineLocationOn } from "react-icons/md";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <section
      id="footer"
      className="w-full flex flex-col text-white bg-[#218DCE] px-6 sm:px-12 md:px-16 lg:px-28 py-12 overflow-hidden"
    >
      {/* Top Section */}
      <div className="flex flex-col md:flex-row flex-wrap gap-8 md:gap-20 mb-8">
        <div className="flex-1 min-w-[250px]">
          <h1 className="text-xl sm:text-2xl font-semibold">
            Locus Enterprises
          </h1>
          <p className="text-sm mt-4 text-justify">
            Connecting businesses through innovative network solutions and
            enterprise technology.
          </p>
        </div>

        <div className="flex-1 min-w-[150px]">
          <h1 className="font-semibold">About Us</h1>
          <p className="text-sm mt-2">Click about to know more about us</p>
        </div>

        <div className="flex-1 min-w-[150px]">
          <h1 className="font-semibold">Services</h1>
          <p className="text-sm mt-2">
            Providing you with networking solutions
          </p>
        </div>

        <div className="flex-1 min-w-[150px]">
          <h1 className="font-semibold">Why Us</h1>
          <p className="text-sm mt-2">Know why you would want to choose us</p>
        </div>

        <div className="flex-1 min-w-[150px]">
          <h1 className="font-semibold">Contact</h1>
          <p className="text-sm mt-2">Submit your queries above</p>
        </div>
      </div>

      <hr className="border" />

      {/* Middle Section */}
      <div className="my-8">
        <h1 className="font-semibold text-lg">GET IN TOUCH</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-4">
          {/* Email */}
          <div className="flex gap-4">
            <TfiEmail className="text-2xl text-white mt-1" />
            <div>
              <h1 className="font-semibold">Email</h1>
              <p className="text-sm">info@locusenterises.com.np</p>
            </div>
          </div>

          {/* Phone */}
          <div className="flex gap-4">
            <FiPhone className="text-2xl text-white mt-1" />
            <div>
              <h1 className="font-semibold">Phone</h1>
              <p className="text-sm">9841478968</p>
            </div>
          </div>

          {/* Address */}
          <div className="flex gap-4">
            <MdOutlineLocationOn className="text-3xl text-white mt-0.5" />
            <div>
              <h1 className="font-semibold">Address</h1>
              <p className="text-sm">Sankhamul, Kathmandu</p>
            </div>
          </div>
        </div>
      </div>

      <hr className="border" />

      {/* Bottom Section */}
      <div className="mt-8 text-center text-sm">
        <p>&copy; {currentYear} Locus Enterprises. All rights reserved.</p>
      </div>
    </section>
  );
}
