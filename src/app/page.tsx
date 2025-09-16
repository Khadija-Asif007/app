import Image from "next/image";

// rafce
const HomePage = () => {
  return (
    <section className="text-center space-y-6 p-8">
      <h1 className="text-4xl font-bold">Welcome to Our Digital Space</h1>
      <p className="text-lg text-gray-700 max-w-2xl mx-auto">
        We design and develop modern websites that combine speed, usability, and
        clean design. Our goal is to create digital solutions that make a real
        impact for businesses and individuals.
      </p>
      <div className="flex justify-center">
        <Image
          src="/home.jpeg"
          alt="Modern workspace with technology"
          width={600}
          height={400}
          className="rounded-lg shadow-md"
        />
      </div>
    </section>
  );
};

export default HomePage;
