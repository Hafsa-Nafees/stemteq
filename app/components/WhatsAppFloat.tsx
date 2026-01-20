"use client";

export default function WhatsAppFloat() {
  const whatsappNumber = "94742220078"; // no +, no spaces
  const whatsappText = encodeURIComponent(
    "Hi stemTEQ, I’m looking to grow my business with a well-designed website and would appreciate more information about your services",
  );

  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappText}`;

  return (
    <a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with StemTEQ on WhatsApp"
      className="
        fixed md:bottom-10 bottom-7 md:right-10 right-7 z-50
        h-16 w-16
        rounded-full
        shadow-lg
       whatsapp-bump
      "
    >
      <img
        src="/whatsapp/chat.png"
        alt="WhatsApp quick chat"
        className="h-full w-full rounded-full object-cover"
      />
    </a>
  );
}
