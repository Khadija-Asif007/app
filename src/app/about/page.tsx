import Image from "next/image";

// rafce
const AboutPage = () => {
  return (
    <section className="text-center space-y-6 p-8">
      <h1 className="text-3xl font-bold">About Us</h1>
      <p className="text-lg text-gray-700 max-w-2xl mx-auto">
        We are a team of passionate developers and designers who believe in the
        power of creativity and technology. Our mission is to build solutions
        that are not only visually appealing but also reliable and scalable for
        the future.
      </p>
      <div className="flex justify-center">
        <Image
          src="/about.jpeg"
          alt="Team collaborating in office"
          width={600}
          height={400}
          className="rounded-lg shadow-md"
        />
      </div>
    </section>
  );
};

export default AboutPage;
