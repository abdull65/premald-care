import {
  Brain,
  CalendarClock,
  ClipboardCheck,
  HandHeart,
  HeartHandshake,
  Home,
  MessageCircleHeart,
  Moon,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";

export const services = [
  {
    slug: "dementia-care",
    title: "Dementia Care",
    excerpt:
      "Personalised support for people living with dementia, focused on routine, reassurance, dignity, and quality of life.",
    description:
      "Our dementia care is delivered with patience, understanding, and consistency. We help individuals feel safe and supported in familiar surroundings while giving families greater peace of mind.",
    href: "/services/dementia-care",
    image: "/images/dementia-care.jpg",
    icon: Brain,
    includes: [
      "Support with familiar daily routines",
      "Calm reassurance and companionship",
      "Personal care and daily living assistance",
      "Meaningful activities and gentle engagement",
      "Family communication and updates",
      "Care focused on safety, dignity, and comfort",
    ],
  },
  {
    slug: "personal-care",
    title: "Personal Care",
    excerpt:
      "Sensitive support with personal hygiene, grooming, dressing, and essential day-to-day routines.",
    description:
      "Personal care is provided discreetly and respectfully, helping people maintain comfort, dignity, and confidence while receiving the support they need at home.",
    href: "/services/personal-care",
    image: "/images/personal-care.jpg",
    icon: HeartHandshake,
    includes: [
      "Washing, bathing, and showering support",
      "Dressing and grooming assistance",
      "Continence care",
      "Medication reminders",
      "Morning and evening routines",
      "Support that protects dignity and privacy",
    ],
  },
  {
    slug: "respite-care",
    title: "Respite Care",
    excerpt:
      "Planned or emergency cover that allows family caregivers to rest while their loved one continues receiving quality support.",
    description:
      "Respite care gives family carers time to recharge, attend to personal commitments, or manage unexpected situations while ensuring their loved one remains safe, comfortable, and well cared for.",
    href: "/services/respite-care",
    image: "/images/respite-care.jpg",
    icon: ShieldCheck,
    includes: [
      "Short-term care cover",
      "Emergency or planned support",
      "Personal care and companionship",
      "Meal preparation and daily assistance",
      "Support while family carers rest",
      "Flexible care based on individual needs",
    ],
  },
  {
    slug: "live-in-care",
    title: "Live-in Care",
    excerpt:
      "Continuous, personalised care from a trained live-in carer, helping people remain comfortable in their own home.",
    description:
      "Live-in care provides dedicated support in the place a person knows best. It offers reassurance, companionship, and practical help throughout the day and night.",
    href: "/services/live-in-care",
    image: "/images/live-in-care.jpg",
    icon: Home,
    includes: [
      "Dedicated care support at home",
      "Help with personal routines",
      "Companionship and emotional reassurance",
      "Meal preparation and light household support",
      "Support with appointments and daily activities",
      "Flexible support as needs change",
    ],
  },
  {
    slug: "wake-in-sleep-in-care",
    title: "Wake-in & Sleep-in Care",
    excerpt:
      "Overnight support for people who need reassurance, assistance, or a caring presence during the night.",
    description:
      "Our overnight care provides peace of mind for individuals and families. Whether active support is needed through the night or reassurance is required nearby, we help make nights safer and more comfortable.",
    href: "/services/wake-in-sleep-in-care",
    image: "/images/services/wake-in-sleep-in-care.jpg",
    icon: Moon,
    includes: [
      "Overnight reassurance and monitoring",
      "Support with night-time routines",
      "Assistance getting in and out of bed",
      "Help with toileting or continence needs",
      "Comfort and companionship during the night",
      "Peace of mind for families",
    ],
  },
  {
    slug: "palliative-care",
    title: "Palliative Care",
    excerpt:
      "Compassionate support for individuals and families during advanced illness or end-of-life care.",
    description:
      "Palliative care is delivered with warmth, sensitivity, and dignity. We support comfort, emotional wellbeing, and daily needs while working respectfully around the wishes of the individual and their family.",
    href: "/services/palliative-care",
    image: "/images/services/palliative-care.jpg",
    icon: HandHeart,
    includes: [
      "Comfort-focused personal care",
      "Emotional support and companionship",
      "Support for families",
      "Respectful daily living assistance",
      "Help maintaining dignity and comfort",
      "Care shaped around individual wishes",
    ],
  },
  {
    slug: "home-help",
    title: "Home Help",
    excerpt:
      "Support with cleaning, tidying, light household tasks, and everyday routines that make home life easier.",
    description:
      "Home help keeps the living environment safe, comfortable, and manageable. From light housekeeping to meal preparation, we provide practical support that helps people enjoy their home with confidence.",
    href: "/services/home-help",
    image: "/images/home-help.jpg",
    icon: Sparkles,
    includes: [
      "Light cleaning and tidying",
      "Laundry and bed-making support",
      "Meal preparation",
      "Shopping and household errands",
      "Keeping living spaces safe and comfortable",
      "Practical help with daily routines",
    ],
  },
  {
    slug: "companionship",
    title: "Companionship",
    excerpt:
      "Friendly conversation, shared activities, and thoughtful presence to reduce loneliness and support wellbeing.",
    description:
      "Companionship care helps people feel connected, valued, and supported. It can include conversation, hobbies, outings, appointments, and gentle encouragement throughout the day.",
    href: "/services/companionship",
    image: "/images/companionship.jpg",
    icon: Users,
    includes: [
      "Friendly conversation and emotional support",
      "Help with hobbies and activities",
      "Support attending appointments",
      "Light household assistance",
      "Meal preparation support",
      "Encouragement for social wellbeing",
    ],
  },
];

export const processSteps = [
  {
    title: "Tell us what you need",
    text: "We start with a friendly conversation to understand your situation, concerns, routines, and care goals.",
    icon: MessageCircleHeart,
  },
  {
    title: "Create a care plan",
    text: "We shape a personalised plan around the level of support required, preferred routines, and family expectations.",
    icon: ClipboardCheck,
  },
  {
    title: "Begin support at home",
    text: "Care is delivered with patience, dignity, and attention to the person’s comfort and independence.",
    icon: ShieldCheck,
  },
  {
    title: "Review and adjust",
    text: "As needs change, we review the care plan and adjust support so it remains reliable and relevant.",
    icon: CalendarClock,
  },
];
