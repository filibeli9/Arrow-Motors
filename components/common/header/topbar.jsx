import Link from "next/link";
import { FaFacebook, FaInstagram, FaWhatsapp, FaYoutube } from "react-icons/fa";
import { BsFillTelephoneFill } from "react-icons/bs";
import { MdEmail } from "react-icons/md";
import "./header.scss";
import { constants } from "@/constants/index";

const Topbar = () => {
  const {
    website: { phone, email, instagram, whatsapp, facebook, youtube },
  } = constants;

  return (
    <div className="topbar align-items-center">
      <ul className="d-flex gap-3 mb-0 align-items-center">
        <li>
          <Link href={`tel:${phone}`} className="d-flex align-items-center">
            <BsFillTelephoneFill />
            <span className="ps-1 d-none d-lg-inline">{phone}</span>
          </Link>
        </li>
        <li>
          <Link href={`mailto:${email}`} className="d-flex align-items-center">
            <MdEmail />
            <span className="ps-1 d-none d-lg-inline me-1">{email}</span>
          </Link>
        </li>
      </ul>
      <ul className="social-bar d-flex d-lg-none mb-0 align-items-center">
        <li>
          <Link href={instagram} target="_blank">
            <FaInstagram />
          </Link>
        </li>
        <li>
          <Link href={whatsapp} target="_blank">
            <FaWhatsapp />
          </Link>
        </li>
        <li>
          <Link href={facebook} target="_blank">
            <FaFacebook />
          </Link>
        </li>
        <li>
          <Link href={youtube} target="_blank">
            <FaYoutube />
          </Link>
        </li>
      </ul>
    </div>
  );
};

export default Topbar;
