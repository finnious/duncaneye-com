export const site = {
  name: 'Duncan Eye PLLC',
  short: 'Duncan Eye',
  url: 'https://duncaneye.com',
  phone: '(901) 692-5780',
  phoneHref: 'tel:+19016925780',
  fax: '(901) 692-5789',
  email: 'duncaneyememphis@gmail.com',
  street: '6363 Poplar Avenue Suite 101',
  city: 'Memphis',
  state: 'TN',
  stateLong: 'Tennessee',
  zip: '38119',
  hours: [
    { days: 'Monday–Thursday', time: '8:00–4:30', schema: 'Mo-Th 08:00-16:30' },
    { days: 'Friday', time: '8:00–1:00', schema: 'Fr 08:00-13:00' },
  ],
  billPay: 'https://www.personapay.com/duncaneye/login',
  mapsLink:
    'https://www.google.com/maps/place/6363+Poplar+Ave,+Memphis,+TN+38119,+USA/@35.099863,-89.850376,16z/data=!4m5!3m4!1s0x887f84cb45411a9b:0x1c979928f410a539!8m2!3d35.100053!4d-89.851127?hl=en',
  mapEmbed:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3264.267219056402!2d-89.85330118541289!3d35.1000377692347!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x887f84cb459facd7%3A0xa5045b3767a1eb01!2sDuncan%20Eye%2C%20PLLC!5e0!3m2!1sen!2sus!4v1571714951622!5m2!1sen!2sus',
  geo: { lat: 35.1000378, lng: -89.8511271 },
  forms: {
    newPatient: { label: 'New Patient Registration Packet', href: '/uploads/2024/08/New-Patient-Registration-Packet-2024.pdf' },
    cataract: { label: 'Cataract Consent Forms', href: '/uploads/2023/03/website_cataract_consents_dec2022.pdf' },
    // The live footer still links this older 2020 consent PDF; v1 keeps it, v2 uses the 2023 one everywhere.
    cataractFooterOld: { label: 'Cataract Consent Forms', href: '/uploads/2020/05/Cataract-Consent-Website.pdf' },
  },
};

export const nav = [
  { label: 'About', href: '/about-our-doctors/', children: [
    { label: 'About Our Doctor', href: '/about-our-doctors/' },
    { label: 'About Our Staff', href: '/about-our-staff/' },
  ] },
  { label: 'Patient Forms', href: '/patient-forms/', children: [
    { label: 'New Patient Registration Packet', href: site.forms.newPatient.href },
    { label: 'Cataract Consent Forms', href: site.forms.cataract.href },
  ] },
  { label: 'FAQ', href: '/faq/', children: [
    { label: 'What are my payment options?', href: '/faq/what-are-my-payment-options/' },
    { label: 'Do you accept Medicare?', href: '/faq/do-you-accept-medicare/' },
    { label: 'What should I bring to my appointment?', href: '/faq/what-should-i-bring-to-my-appointment/' },
    { label: 'How long will my appointment take?', href: '/faq/how-long-will-my-appointment-take/' },
    { label: 'Will I need a driver?', href: '/faq/will-i-need-a-driver/' },
  ] },
  { label: 'Contact', href: '/contact/' },
  { label: 'Bill Pay', href: site.billPay, external: true },
];

export const testimonials = [
  { name: 'Leigh B', text: 'My 16 year old son had an appointment with Dr. Duncan a week ago for his chronic headaches to rule out eye issues which she did. I was immensely impressed with her ability to think outside the box and take the time to discuss that with us. She an A+ doctor!' },
  { name: 'James H', text: 'My name is Debra Halley and recently saw Dr.Duncan for a consult after a cyst was removed under my eye.I was anxious and she put all my qualms to rest.Her kindness,sincerity,honest approach in her field is a breath of fresh air in the medical field.I left fully informed and happy in the knowledge and expertise that was bestowed and many more learning experiences.Thank you!!!' },
];
