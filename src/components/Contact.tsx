import { useState } from "react";

const socialLinks = [
  { name: "LinkedIn", href: "https://www.linkedin.com/in/arunadevi-vadivel" },
  { name: "Behance", href: "https://www.behance.net/arunadevadivel" },
];

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await fetch("https://formspree.io/f/maqdnryy", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch (error) {
      setStatus("error");
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <section id="contact" className="py-20 md:py-28">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="mb-12">
          <span className="section-label mb-3 block">Contact</span>
          <h2 className="section-title">
            Let's Get in <br /> Touch
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left */}
          <div>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8 max-w-md">
              Have a question, proposal, or collaboration idea?  
              Just drop a message — it’ll come straight to my inbox.
            </p>

            <p className="text-sm text-muted-foreground mb-4">Follow</p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-sm font-medium hover:bg-primary hover:text-primary-foreground transition-all"
                >
                  {social.name.charAt(0)}
                </a>
              ))}
            </div>
          </div>

          {/* Right - Form */}
          <div>
            <form onSubmit={handleSubmit} className="space-y-5">
              <input
                type="text"
                name="name"
                placeholder="Name"
                value={formData.name}
                onChange={handleChange}
                className="input-soft"
                required
              />

              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                className="input-soft"
                required
              />

              <textarea
                name="message"
                placeholder="Message"
                rows={5}
                value={formData.message}
                onChange={handleChange}
                className="input-soft resize-none"
                required
              />

              <button type="submit" className="btn-primary w-full md:w-auto">
                Send Message
              </button>

              {status === "success" && (
                <p className="text-green-500 text-sm mt-2">
                  ✅ Message sent successfully! I’ll get back to you soon.
                </p>
              )}

              {status === "error" && (
                <p className="text-red-500 text-sm mt-2">
                  ❌ Something went wrong. Please try again.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;