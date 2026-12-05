const About = () => {
  return (
    <section className="flex items-center justify-center h-screen w-full ">
      <div className="text-center">
        <h1 className="text-5xl font-medium text-primary">
          Youbloom React Demo App
        </h1>
        <p className="max-w-[50%] mx-auto mt-6 text-accent-foreground">
          This React web application was built as part of a technical assessment
          to demonstrate clean component architecture, client-side routing, and
          REST API integration. It features mock phone number authentication
          with persistent session state, real-time search filtering across user
          profiles fetched from JSONPlaceholder, and a responsive interface
          designed for clarity and usability across devices.
        </p>
      </div>
    </section>
  );
};

export default About;
