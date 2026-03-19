import { FaFacebook, FaInstagram, FaWhatsapp, FaYoutube } from 'react-icons/fa';
import { constants } from '@/constants';
  
const { website: {instagram, whatsapp, facebook, youtube}} = constants

export const socialMediaData = [
  { href: instagram, Icon: FaInstagram, label: "Instagram" },
  { href: facebook, Icon: FaFacebook, label: "Facebook" },
  { href: whatsapp, Icon: FaWhatsapp, label: "WhatsApp" },
  { href: youtube, Icon: FaYoutube, label: "YouTube" }
];