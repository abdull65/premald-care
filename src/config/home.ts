import {
  HeartHandshake,
  ShieldCheck,
  UserRoundCheck,
  Clock3,
  Home,
  Users,
  Brain,
  BadgeCheck,
  ClipboardCheck,
  HandHeart,
} from "lucide-react";

export const trustItems = [
  {
    title: "CQC Regulated",
    text: "Safe, effective and well-led care standards",
    icon: ShieldCheck,
  },
  {
    title: "Highly Recommended",
    text: "Trusted by families and service users",
    icon: BadgeCheck,
  },
  {
    title: "Personalised Care",
    text: "Care plans shaped around individual needs",
    icon: HeartHandshake,
  },
  {
    title: "Support at Home",
    text: "Helping loved ones stay safe and comfortable",
    icon: Home,
  },
];

export const services = [
  {
    title: "Personal Care",
    text: "Respectful support with washing, dressing, grooming, hygiene, and daily routines.",
    icon: HeartHandshake,
  },
  {
    title: "Companionship",
    text: "Friendly visits, conversation, emotional support, and help with everyday activities.",
    icon: Users,
  },
  {
    title: "Medication Support",
    text: "Reliable reminders and support to help clients manage medication safely.",
    icon: ClipboardCheck,
  },
  {
    title: "Meal & Home Support",
    text: "Help with meal preparation, light household tasks, and maintaining comfort at home.",
    icon: Home,
  },
  {
    title: "Dementia Care",
    text: "Patient, specialist support for people living with dementia and memory-related needs.",
    icon: Brain,
  },
  {
    title: "Live-in Care",
    text: "Dedicated care and companionship for those who need ongoing support at home.",
    icon: UserRoundCheck,
  },
  {
    title: "Daily Home Visits",
    text: "Flexible visits designed around your routine, from short calls to longer support.",
    icon: Clock3,
  },
  {
    title: "Respite Care",
    text: "Short-term support that gives family carers time to rest, recharge, or travel.",
    icon: HandHeart,
  },
];

export const whyChooseUs = [
  {
    value: "CQC",
    label: "Regulated care provider",
  },
  {
    value: "Good",
    label: "Care standards we aspire to uphold",
  },
  {
    value: "1:1",
    label: "Personalised care planning",
  },
  {
    value: "Home",
    label: "Support in familiar surroundings",
  },
];

export const journeySteps = [
  {
    step: "1",
    title: "Contact Us",
    text: "Get in touch and we’ll listen carefully to understand your situation.",
  },
  {
    step: "2",
    title: "Needs Assessment",
    text: "We arrange an assessment to understand the care and support required.",
  },
  {
    step: "3",
    title: "Care Plan",
    text: "We create a personalised care plan shaped around individual needs.",
  },
  {
    step: "4",
    title: "Start Care",
    text: "Once everything is agreed, your care begins with the right support in place.",
  },
];

export const testimonials = [
  {
    quote:
      "The carers are kind, patient and respectful. They have made such a difference to our family.",
    name: "Sarah A.",
    role: "Daughter of Client",
  },
  {
    quote:
      "Premald Care gave us peace of mind knowing Dad is safe, comfortable and well supported at home.",
    name: "Mark T.",
    role: "Son of Client",
  },
  {
    quote:
      "Professional, reliable and genuinely compassionate. The support has been excellent.",
    name: "Linda R.",
    role: "Client",
  },
];
