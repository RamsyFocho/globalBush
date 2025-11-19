
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQ = () => {
  const faqs = [
    {
      question: "What is an eSIM?",
      answer:
        "An eSIM (embedded SIM) is a digital SIM that allows you to activate a cellular plan without using a physical SIM card. It's built into your device and can be programmed remotely.",
    },
    {
      question: "How do I install an eSIM?",
      answer:
        "After purchase, you'll receive a QR code via email. Simply scan this QR code with your device's camera in your phone settings, and follow the on-screen instructions to install your eSIM.",
    },
    {
      question: "Which devices support eSIM?",
      answer:
        "Most modern smartphones support eSIM, including iPhone XS and later models, Google Pixel 3 and later, Samsung Galaxy S20 and newer, and many other devices. Check your device compatibility on our website.",
    },
    {
      question: "Can I use my regular SIM and eSIM at the same time?",
      answer:
        "Yes! Most devices support dual SIM functionality, allowing you to keep your primary SIM active while using the eSIM for data. This way, you can receive calls and texts on your regular number while using local data rates.",
    },
    {
      question: "When does my eSIM plan start?",
      answer:
        "Your plan activates when you first connect to a mobile network in your destination country. The validity period starts counting from that moment.",
    },
    {
      question: "What happens if I run out of data?",
      answer:
        "You can easily top up your eSIM with additional data through our app or website. Simply select your destination and choose a top-up package that suits your needs.",
    },
    {
      question: "Do you offer refunds?",
      answer:
        "We offer refunds for unused eSIMs within 7 days of purchase, provided the QR code hasn't been installed. Once installed and activated, eSIMs are non-refundable.",
    },
    {
      question: "Is customer support available?",
      answer:
        "Yes! Our customer support team is available 24/7 via email, chat, and phone to help you with any questions or issues you may encounter.",
    },
  ];

  return (
      <main className="flex-1">
        <section className="bg-gradient-to-b from-accent to-background py-12">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl font-bold text-foreground mb-4 text-center">
              Frequently Asked Questions
            </h1>
            <p className="text-lg text-muted-foreground text-center max-w-2xl mx-auto">
              Find answers to common questions about eSIMs and our services
            </p>
          </div>
        </section>

        <section className="py-12">
          <div className="container mx-auto px-4 max-w-3xl">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger className="text-left">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>
      </main>

  );
};

export default FAQ;
