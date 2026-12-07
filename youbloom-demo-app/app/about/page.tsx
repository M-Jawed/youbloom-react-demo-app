const About = () => {
  return (
    <section className="flex min-h-[calc(100vh-13rem)] w-full items-center justify-center px-6 py-10">
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="text-3xl font-medium text-primary sm:text-5xl">
          Youbloom React Demo App
        </h1>
        <p className="mt-6 text-sm leading-relaxed text-accent-foreground sm:text-base">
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
