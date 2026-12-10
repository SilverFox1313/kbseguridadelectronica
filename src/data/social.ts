import type { IconType } from "react-icons";
import {
  FaFacebookF,
  FaInstagram,
  FaTiktok,
  FaWhatsapp,
  FaYoutube,
} from "react-icons/fa6";

export interface SocialItem {
  name: string;
  icon: IconType;
  bgClass: string;
  link: string;
}

export const socialLinks: SocialItem[] = [
  {
    name: "WhatsApp",
    icon: FaWhatsapp,
    bgClass: "bg-emerald-500",
    link: "https://wa.me/18098501333",
  },
  {
    name: "Facebook",
    icon: FaFacebookF,
    bgClass: "bg-blue-600",
    link: "https://www.facebook.com/share/1CVtV6c51z/",
  },
  {
    name: "Instagram",
    icon: FaInstagram,
    bgClass: "bg-gradient-to-tr from-yellow-500 via-pink-500 to-purple-600",
    link: "https://www.instagram.com/kbseguridadelectronica?utm_source=qr&igsh=Y2JuaTl4c3p0dWt6",
  },
  {
    name: "YouTube",
    icon: FaYoutube,
    bgClass: "bg-red-600",
    link: "https://youtube.com/@kbseguridadelectronica1?si=FVwfoi7IdvIp0Obf",
  },
  {
    name: "TikTok",
    icon: FaTiktok,
    bgClass: "bg-gray-950 border border-gray-700",
    link: "https://www.tiktok.com/@kbseguridadelectronica?_t=ZS-8yVs2KGTQZD&_r=1",
  },
];
