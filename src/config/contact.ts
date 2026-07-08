import { Clock3, Mail, MapPin, Phone } from "lucide-react";

export const contactItems = [
  {
    label: "Phone",
    value: "+44 XXX XXX XXXX",
    href: "tel:+44XXXXXXXXXX",
    icon: Phone,
  },
  {
    label: "Email",
    value: "info@premaldcare.co.uk",
    href: "mailto:info@premaldcare.co.uk",
    icon: Mail,
  },
  {
    label: "Location",
    value: "Essex, United Kingdom",
    href: null,
    icon: MapPin,
  },
  {
    label: "Opening Hours",
    value: "Mon - Fri: 8:00am - 6:00pm\nSat: 9:00am - 1:00pm",
    href: null,
    icon: Clock3,
  },
];

export const contactFaqs = [
  {
    question: "Do I need to know exactly what care I need?",
    answer:
      "No. You can simply tell us what is happening, and our team will help guide you toward the right type of support.",
  },
  {
    question: "Can I speak to someone before making a decision?",
    answer:
      "Yes. We encourage families to speak with us first so we can understand their situation and explain the next steps clearly.",
  },
  {
    question: "Do you support people at home?",
    answer:
      "Yes. Premald Care provides home care support designed to help people remain safe, comfortable, and independent at home.",
  },
];
