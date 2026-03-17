export default function HomeImprovementLandingPage() {
    const googleFormLink = "https://forms.gle/UmHrwirYQYJ6qNTk9";
    const services = [
      {
        title: "Home Renovation",
        description:
          "Complete interior and exterior renovation solutions tailored to your home and budget.",
        icon: "🏠",
      },
      {
        title: "Kitchen Remodeling",
        description:
          "Upgrade your kitchen with modern finishes, better storage, and a layout that works.",
        icon: "🍽️",
      },
      {
        title: "Bathroom Upgrades",
        description:
          "Refresh your bathroom with stylish fixtures, improved comfort, and clean craftsmanship.",
        icon: "🛁",
      },
      {
        title: "Basement Finishing",
        description:
          "Turn unused basement space into a functional, beautiful extension of your home.",
        icon: "🧱",
      },
      {
        title: "General Repairs",
        description:
          "From minor fixes to major repairs, we handle the work quickly and professionally.",
        icon: "🛠️",
      },
      {
        title: "Custom Projects",
        description:
          "Need something unique? We build custom solutions designed around your goals.",
        icon: "📐",
      },
    ];
  
    const steps = [
      {
        title: "Request a Quote",
        description:
          "Tell us about your project and what you need help with.",
      },
      {
        title: "Get a Quick Response",
        description:
          "We review your request and reach out with next steps fast.",
      },
      {
        title: "Start Your Project",
        description:
          "Approve the plan and let our team bring your vision to life.",
      },
    ];
  
    const testimonials = [
      {
        name: "Sarah M.",
        text: "Great service, very professional and finished on time. The whole process was smooth from start to finish.",
      },
      {
        name: "Daniel R.",
        text: "They renovated our bathroom beautifully and stayed within budget. We would definitely hire them again.",
      },
      {
        name: "Priya K.",
        text: "Fast response, clear communication, and quality workmanship. Highly recommended for home projects.",
      },
    ];
  
    const projectTypes = [
      "Home Renovation",
      "Kitchen Remodeling",
      "Bathroom Upgrades",
      "Basement Finishing",
      "General Repairs",
      "Custom Projects",
    ];
  
    return (
      <div className="min-h-screen bg-white text-slate-800">
        <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
            <div>
              <p className="text-lg font-bold tracking-tight text-slate-900">
                Milestone Contracting & Home Improvement
              </p>
              <p className="text-sm text-slate-500">General Contractor</p>
            </div>
            <a
              href={googleFormLink}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:scale-[1.02]"
            >
              Get Free Quote
            </a>
          </div>
        </header>
  
        <main>
          <section
            className="relative overflow-hidden"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(255,255,255,0.92), rgba(255,255,255,0.82)), url('https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1600&q=80')",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-2 lg:px-8 lg:py-24">
              <div className="flex flex-col justify-center">
                <p className="mb-4 inline-flex w-fit rounded-full border border-slate-300 bg-white px-3 py-1 text-sm font-medium text-slate-700 shadow-sm">
                  Trusted Home Improvement Services
                </p>
                <h1 className="max-w-2xl text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
                  Get a Free Quote for Your Home Project
                </h1>
                <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600">
                  Reliable, affordable, and professional home improvement services in your area.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={googleFormLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-slate-900 px-6 py-3 text-center text-base font-semibold text-white shadow-lg transition hover:-translate-y-0.5"
                  >
                    Get Free Quote
                  </a>
                  <a
                    href="#services"
                    className="rounded-full border border-slate-300 bg-white px-6 py-3 text-center text-base font-semibold text-slate-800 transition hover:bg-slate-50"
                  >
                    View Services
                  </a>
                </div>
                <div className="mt-8 grid max-w-lg grid-cols-3 gap-4 text-sm text-slate-600">
                  <div className="rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-sm">
                    <p className="text-xl font-bold text-slate-900">Fast</p>
                    <p>Quick responses</p>
                  </div>
                  <div className="rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-sm">
                    <p className="text-xl font-bold text-slate-900">Local</p>
                    <p>Trusted service</p>
                  </div>
                  <div className="rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-sm">
                    <p className="text-xl font-bold text-slate-900">Quality</p>
                    <p>Professional work</p>
                  </div>
                </div>
              </div>
  
              <div className="flex items-center justify-center">
                <div className="w-full max-w-md rounded-[28px] border border-slate-200 bg-white p-6 shadow-2xl">
                  <h2 className="text-2xl font-bold text-slate-900">Request Your Free Quote</h2>
                  <p className="mt-2 text-sm text-slate-600">
                    Complete the quick quote form and we’ll get back to you shortly.
                  </p>
                  <form className="mt-6 space-y-4" onSubmit={(e) => e.preventDefault()}>
                    <div>
                      <label className="mb-2 block text-sm font-medium text-slate-700">Name</label>
                      <input
                        type="text"
                        name="name"
                        placeholder="Your full name"
                        className="w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none ring-0 transition focus:border-slate-900"
                        readOnly
                      />
                    </div>
                    <div>
                      <label className="mb-2 block text-sm font-medium text-slate-700">Phone Number</label>
                      <input
                        type="tel"
                        name="phone"
                        placeholder="(555) 123-4567"
                        className="w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none ring-0 transition focus:border-slate-900"
                        readOnly
                      />
                    </div>
                    <div>
                      <label className="mb-2 block text-sm font-medium text-slate-700">Type of Project</label>
                      <select
                        name="projectType"
                        className="w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none transition focus:border-slate-900"
                        defaultValue=""
                        disabled
                      >
                        <option value="" disabled>
                          Select a project type
                        </option>
                        {projectTypes.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="mb-2 block text-sm font-medium text-slate-700">Location</label>
                      <input
                        type="text"
                        name="location"
                        placeholder="Your city or area"
                        className="w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none ring-0 transition focus:border-slate-900"
                        readOnly
                      />
                    </div>
                    <div>
                      <label className="mb-2 block text-sm font-medium text-slate-700">Optional Message</label>
                      <textarea
                        name="message"
                        rows={4}
                        placeholder="Tell us a little about your project"
                        className="w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none ring-0 transition focus:border-slate-900"
                        readOnly
                      />
                    </div>
                    <a
                      href={googleFormLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block w-full rounded-full bg-slate-900 px-6 py-3 text-center text-base font-semibold text-white shadow-lg transition hover:-translate-y-0.5"
                    >
                      Continue to Quote Form
                    </a>
                    <p className="text-sm leading-6 text-slate-600">
                      Complete the quick quote form and we’ll get back to you shortly.
                    </p>
                    <p className="text-xs leading-5 text-slate-500">
                      This page is frontend-only and ready to redirect leads to your Google Form.
                    </p>
                  </form>
                </div>
              </div>
            </div>
          </section>
  
          <section id="services" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
                Our Services
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Home improvement services designed for homeowners
              </h2>
              <p className="mt-4 text-lg text-slate-600">
                Whether you need a full renovation or simple repairs, we deliver dependable workmanship with attention to detail.
              </p>
            </div>
  
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => (
                <div
                  key={service.title}
                  className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-2xl">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">{service.title}</h3>
                  <p className="mt-3 leading-7 text-slate-600">{service.description}</p>
                </div>
              ))}
            </div>
          </section>
  
          <section className="bg-slate-50 py-16 lg:py-20">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="text-center">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
                  How It Works
                </p>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                  A simple process from quote to completion
                </h2>
              </div>
  
              <div className="mt-12 grid gap-6 md:grid-cols-3">
                {steps.map((step, index) => (
                  <div
                    key={step.title}
                    className="rounded-[28px] border border-slate-200 bg-white p-8 text-center shadow-sm"
                  >
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-slate-900 text-lg font-bold text-white">
                      {index + 1}
                    </div>
                    <h3 className="mt-5 text-xl font-bold text-slate-900">{step.title}</h3>
                    <p className="mt-3 leading-7 text-slate-600">{step.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
  
          <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
            <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
                  Before & After
                </p>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                  Results homeowners can feel confident about
                </h2>
                <p className="mt-4 text-lg text-slate-600">
                  Showcase your recent projects here to help potential clients picture what is possible in their own home.
                </p>
  
                <div className="mt-8 grid grid-cols-2 gap-4">
                  <img
                    src="https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=900&q=80"
                    alt="Modern kitchen renovation"
                    className="h-48 w-full rounded-[24px] object-cover shadow-md sm:h-60"
                  />
                  <img
                    src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80"
                    alt="Beautifully remodeled living space"
                    className="h-48 w-full rounded-[24px] object-cover shadow-md sm:h-60"
                  />
                  <img
                    src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80"
                    alt="Updated interior project"
                    className="h-48 w-full rounded-[24px] object-cover shadow-md sm:h-60"
                  />
                  <img
                    src="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=900&q=80"
                    alt="Bathroom renovation detail"
                    className="h-48 w-full rounded-[24px] object-cover shadow-md sm:h-60"
                  />
                </div>
              </div>
  
              <div>
                <div className="rounded-[32px] bg-slate-900 p-8 text-white shadow-2xl">
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-300">
                    Trusted by Homeowners
                  </p>
                  <h3 className="mt-3 text-3xl font-bold">Why homeowners choose us</h3>
                  <p className="mt-4 text-slate-300">
                    We focus on clear communication, reliable timelines, and workmanship you can trust.
                  </p>
  
                  <div className="mt-8 space-y-4">
                    {testimonials.map((testimonial) => (
                      <div
                        key={testimonial.name}
                        className="rounded-[24px] border border-white/10 bg-white/5 p-5"
                      >
                        <p className="text-base leading-7 text-slate-100">
                          “{testimonial.text}”
                        </p>
                        <p className="mt-3 text-sm font-semibold text-slate-300">
                          {testimonial.name}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>
  
          <section id="quote-form" className="bg-slate-50 py-16 lg:py-20">
            <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
              <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-xl sm:p-10">
                <div className="max-w-2xl">
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
                    Free Quote Form
                  </p>
                  <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                    Tell us about your home project
                  </h2>
                  <p className="mt-4 text-lg text-slate-600">
                    Complete the quick quote form and we’ll get back to you shortly.
                  </p>
                </div>
  
                <form className="mt-8 grid gap-5 sm:grid-cols-2" onSubmit={(e) => e.preventDefault()}>
                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-700">Name</label>
                    <input
                      type="text"
                      name="name"
                      placeholder="Your full name"
                      className="w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none transition focus:border-slate-900"
                      readOnly
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-700">Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="(555) 123-4567"
                      className="w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none transition focus:border-slate-900"
                      readOnly
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-700">Type of Project</label>
                    <select
                      name="projectType"
                      defaultValue=""
                      className="w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none transition focus:border-slate-900"
                      disabled
                    >
                      <option value="" disabled>
                        Select a project type
                      </option>
                      {projectTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-700">Location</label>
                    <input
                      type="text"
                      name="location"
                      placeholder="London, Ontario"
                      className="w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none transition focus:border-slate-900"
                      readOnly
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="mb-2 block text-sm font-medium text-slate-700">Optional Message</label>
                    <textarea
                      name="message"
                      rows={5}
                      placeholder="Describe the project, timeline, or anything else we should know"
                      className="w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none transition focus:border-slate-900"
                      readOnly
                    />
                  </div>
                  <div className="sm:col-span-2 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-sm text-slate-600">
                      Click the button below to complete your request and get a free quote.
                    </p>
                    <a
                      href={googleFormLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full bg-slate-900 px-7 py-3 text-center text-base font-semibold text-white shadow-lg transition hover:-translate-y-0.5"
                    >
                      Continue to Quote Form
                    </a>
                  </div>
                </form>
              </div>
            </div>
          </section>
  
          <section className="px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
            <div className="mx-auto max-w-5xl rounded-[36px] bg-slate-900 px-6 py-12 text-center text-white shadow-2xl sm:px-10">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-300">
                Final Call To Action
              </p>
              <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
                Ready to start your project?
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-300">
                Contact us today and get a fast, free quote for your renovation, repair, or remodeling project.
              </p>
              <a
                href={googleFormLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex rounded-full bg-white px-7 py-3 text-base font-semibold text-slate-900 transition hover:-translate-y-0.5"
              >
                Get Your Free Quote Today
              </a>
            </div>
          </section>
        </main>
  
        <footer className="border-t border-slate-200 bg-white">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-2 lg:px-8">
            <div>
              <h3 className="text-xl font-bold text-slate-900">Milestone Contracting & Home Improvement</h3>
              <p className="mt-3 max-w-md text-slate-600">
                Professional general contracting services for homeowners looking for reliable renovations, repairs, and remodeling work.
              </p>
            </div>
            <div className="grid gap-4 text-sm text-slate-600 sm:grid-cols-3">
              <div>
                <p className="font-semibold text-slate-900">Service Area</p>
                <p className="mt-2">London, Ontario</p>
              </div>
              <div>
                <p className="font-semibold text-slate-900">Phone</p>
                <p className="mt-2">(000) 000-0000</p>
              </div>
              <div>
                <p className="font-semibold text-slate-900">Email</p>
                <p className="mt-2">info@yourbusiness.com</p>
              </div>
            </div>
          </div>
        </footer>
      </div>
    );
  }
  