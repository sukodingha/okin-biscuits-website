import { MapPin, Phone, Mail } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="bg-white py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="text-[#881337] font-semibold text-sm uppercase tracking-widest">
          Get in Touch
        </span>
        <h2 className="mt-2 text-4xl font-extrabold text-[#1d3c6a]">
          Contact Okin Industries
        </h2>
        <p className="mt-4 text-gray-500 max-w-lg mx-auto">
          For wholesale inquiries, media requests, or to say hello — we&apos;d
          love to hear from you.
        </p>

        <div className="mt-12 grid sm:grid-cols-3 gap-8">
          {[
            {
              icon: <MapPin size={28} className="text-[#f59e0b]" />,
              title: "Our Factory",
              detail: "Ijagbo, Kwara State, Nigeria",
            },
            {
              icon: <Phone size={28} className="text-[#f59e0b]" />,
              title: "Phone",
              detail: "+234 800 OKIN BIS",
            },
            {
              icon: <Mail size={28} className="text-[#f59e0b]" />,
              title: "Email",
              detail: "hello@okinbiscuits.ng",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="flex flex-col items-center gap-3 p-6 rounded-2xl bg-[#f8fafc]"
            >
              {item.icon}
              <h3 className="font-bold text-[#1d3c6a]">{item.title}</h3>
              <p className="text-gray-500 text-sm">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
