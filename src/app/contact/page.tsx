import Image from "next/image";

// rafce
const ContactPage = () => {
  return (
    <section className="text-center space-y-6 p-8">
      <h1 className="text-3xl font-bold">Get in Touch</h1>
      <p className="text-lg text-gray-700 max-w-2xl mx-auto">
        Have a project in mind or want to work together? We’d love to hear from
        you. Reach out to us anytime at{" "}
        <span className="font-semibold">info@example.com</span> and let’s start
        building something meaningful.
      </p>
      <div className="flex justify-center">
        <Image
          src="/contact.jpeg"
          alt="Handshake representing collaboration"
          width={600}
          height={400}
          className="rounded-lg shadow-md"
        />
      </div>
    </section>
  );
};

export default ContactPage;
