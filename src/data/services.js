export const services = [
  {
    id: 'website-development',
    icon: 'monitor',
    title: 'Website Design & Development',
    short:
      'A fast, professional website that presents your business properly and turns visitors into enquiries.',
    what: 'A complete business website designed around your brand, your services and the way your customers actually reach you — mobile-first, easy to update and built to load quickly.',
    who: 'Shops, restaurants, salons, clinics and service businesses that rely on walk-ins, calls and word of mouth, and want a credible home on the internet.',
    problems: [
      'Customers search for you online and find nothing — or an outdated listing.',
      'Your social media page alone does not explain your services clearly.',
      'People cannot easily see your prices, timings, location or how to book.',
    ],
    features: [
      'Responsive design for mobile, tablet and desktop',
      'Home, services, gallery, about and contact pages',
      'Google Maps, timings and click-to-call built in',
      'Basic SEO so nearby customers can find you',
      'Fast loading and clean, premium design',
    ],
    example:
      'A neighbourhood salon gets a website with its service list, prices, photos and a booking button — customers check everything on their phone and book in one tap.',
  },
  {
    id: 'landing-pages',
    icon: 'layout',
    title: 'Landing Pages',
    short:
      'One focused page for a launch, an offer or an ad campaign — built to convert, not just to look good.',
    what: 'A single, sharp page with one clear message and one clear action: call, message on WhatsApp, or fill a short enquiry form.',
    who: 'Businesses running promotions, opening a new outlet, launching a product or advertising on Instagram, Google or WhatsApp.',
    problems: [
      'Ad clicks land on a cluttered page and visitors leave without enquiring.',
      'Offers get buried inside a general website.',
      'There is no simple way to measure whether a campaign worked.',
    ],
    features: [
      'Focused headline, offer and call-to-action',
      'WhatsApp and enquiry-form conversion paths',
      'Fast, mobile-first layout',
      'Easy to update for the next campaign',
    ],
    example:
      'A café launching a new outlet runs an Instagram ad to a landing page with the opening offer, menu highlights and a WhatsApp button for table requests.',
  },
  {
    id: 'whatsapp-integration',
    icon: 'chat',
    title: 'WhatsApp Business Integration',
    short:
      'Let customers enquire, order and book on the app they already use every day — straight to your WhatsApp.',
    what: 'WhatsApp click-to-chat woven into your website: enquiry buttons, product messages and booking requests that arrive in your WhatsApp with the details already filled in.',
    who: 'Any local business whose customers prefer messaging over calling or filling long forms.',
    problems: [
      'Customers drop off when the only option is a phone call.',
      'Enquiries arrive without context — no product name, no service, no date.',
      'Booking apps take commission on every customer.',
    ],
    features: [
      'WhatsApp buttons on every important page',
      'Pre-filled messages with product or service details',
      'Booking and order requests in a clear format',
      'No commission to any marketplace app',
    ],
    example:
      'A customer taps “Enquire on WhatsApp” on a product page; the message arrives with the product name already written, so the shop replies with price and availability in seconds.',
  },
  {
    id: 'product-catalogues',
    icon: 'grid',
    title: 'Product Catalogue Websites',
    short:
      'Show your products beautifully with photos, descriptions and one-tap WhatsApp enquiries.',
    what: 'A browsable online catalogue for your products — organised by category, easy to search on a phone, with an enquiry button on every item.',
    who: 'Retail shops, boutiques, gift stores, bakeries and any business that sells from a range of products.',
    problems: [
      'Customers keep asking for photos and prices one by one.',
      'Your full range is invisible outside the shop.',
      'Social media posts disappear down the feed.',
    ],
    features: [
      'Product photos, descriptions and categories',
      'Per-product WhatsApp enquiry links',
      'Mobile-friendly browsing and search',
      'Simple to add new products',
    ],
    example:
      'A gift shop shares one catalogue link on Instagram; customers browse the full range and enquire about the exact product they like.',
  },
  {
    id: 'booking-systems',
    icon: 'calendar',
    title: 'Booking & Appointment Systems',
    short:
      'Appointment requests that reach you in an organised format — no missed calls, no double bookings.',
    what: 'A booking flow on your website where customers pick a service, date and time, and the request reaches you on WhatsApp or email in a clear, structured format.',
    who: 'Salons, studios, clinics, consultants and service providers who run on appointments.',
    problems: [
      'Bookings scattered across calls, DMs and memory.',
      'Customers cannot book outside shop hours.',
      'Missing details mean back-and-forth before confirming.',
    ],
    features: [
      'Service, date and time selection',
      'Structured booking requests to WhatsApp/email',
      'Customer name and number captured upfront',
      'Works around the clock, even when you are closed',
    ],
    example:
      'A salon customer books a haircut for Saturday 11 AM from the website at night; the owner confirms on WhatsApp in the morning.',
  },
  {
    id: 'business-automation',
    icon: 'workflow',
    title: 'Smart Business Automation',
    short:
      'Practical automation for enquiries, notifications and follow-ups — less manual work, fewer missed customers.',
    what: 'Small, sensible automations that connect your website forms to the tools you already use, so enquiries are recorded, you are notified instantly, and nothing falls through the cracks.',
    who: 'Growing businesses that receive enquiries from multiple places and want a simple, reliable system.',
    problems: [
      'Enquiries get lost between calls, messages and notebooks.',
      'Slow replies mean customers go to a competitor.',
      'Repetitive manual follow-ups eat your day.',
    ],
    features: [
      'Instant notifications for new enquiries',
      'Enquiries recorded in an organised sheet or list',
      'Standard reply templates for common questions',
      'Workflows designed around how you already work',
    ],
    example:
      'Every website enquiry is saved automatically and the owner gets an instant alert, so replies go out in minutes instead of hours.',
  },
  {
    id: 'maintenance',
    icon: 'shield',
    title: 'Website Maintenance & Support',
    short:
      'Updates, backups and technical support handled for you, so your website stays fast, safe and current.',
    what: 'Ongoing care for your website: content updates, technical checks, backups and a real person to message when something needs changing.',
    who: 'Business owners who want their website handled professionally without learning technical tools.',
    problems: [
      'Prices, photos and timings go out of date.',
      'Small technical issues stay broken for weeks.',
      'No backup if something goes wrong.',
    ],
    features: [
      'Content and photo updates',
      'Regular backups and health checks',
      'Performance and security monitoring',
      'Priority support on WhatsApp',
    ],
    example:
      'A restaurant updates its menu and festival timings with one message — the website reflects the change the same day.',
  },
];

export const featuredServices = services.filter((s) =>
  ['website-development', 'whatsapp-integration', 'business-automation'].includes(s.id),
);
