import { motion } from "framer-motion";
import resume from "../assets/resume.pdf";
import {
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope,
  FaGraduationCap,
  FaFacebookF,
  FaLinkedinIn,
  FaInstagram,
  FaGithub,
  FaUser
} from "react-icons/fa";

export default function About() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-16">

      {/* TITLE */}
      <div className="mb-12 text-center">
        <h1 className="bg-gradient-to-r from-cyan-300 via-emerald-300 to-pink-400 bg-clip-text text-3xl font-black tracking-wide text-transparent sm:text-4xl lg:text-5xl">
          About Me
        </h1>

        <div className="mx-auto mt-3 h-[4px] w-20 rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400"></div>
      </div>

      {/* CARD */}
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="rounded-3xl bg-white/10 p-5 shadow-2xl backdrop-blur-md sm:p-6 md:p-8"
      >

        {/* NAME + ROLE */}
        <div className="mb-6">

          <h2 className="break-words bg-gradient-to-r from-cyan-300 via-emerald-300 to-pink-400 bg-clip-text text-2xl font-black text-transparent sm:text-3xl">
            Mohamed Saeed Ibrahim Ibrahim Attia
          </h2>

          <div className="mt-2 flex flex-wrap items-center gap-2 text-base text-slate-400 sm:text-lg">
            <span className="text-cyan-300">&lt;/&gt;</span>

            <span className="font-bold text-slate-200">
              Mechatronics Engineer
            </span>

            <span>|</span>

            <span className="font-bold text-slate-200">
              Full Stack Developer
            </span>

            <span>|</span>

            <span className="text-slate-400">
              Backend Team Leader @ CodeExa
            </span>

            <span>|</span>

            <span className="text-slate-400">
              Founder @ MORVEX &amp; ROBOVANCE
            </span>
          </div>

        </div>

        {/* ABOUT TITLE */}
        <div className="mb-4 flex items-center gap-2 text-lg font-bold text-slate-300">
          <FaUser /> About Me
        </div>

        {/* ABOUT TEXT */}
<p className="text-slate-300 leading-7 sm:leading-8 text-sm sm:text-base">
  I am a Mechatronics Engineering graduate with strong hands-on experience in
  <span className="mx-1 font-bold text-cyan-300">Embedded Systems</span>,
  <span className="mx-1 font-bold text-cyan-300">Automation</span>, and
  <span className="mx-1 font-bold text-cyan-300">Robotics</span>.

  <br /><br />

  I have worked with microcontrollers such as Arduino and ESP32,
  developed control systems using PLC, and designed mechanical systems
  using SolidWorks. I focus on building efficient and scalable solutions
  that integrate hardware and software into real-world applications.

  <br /><br />

  I have spent
  <span className="mx-1 font-bold text-cyan-300">3 years working freelance</span>
  on embedded systems and robotics projects, and
  <span className="mx-1 font-bold text-cyan-300">1.5 years as a Full Stack Developer</span>
  building complete web applications with React, Next.js, Node.js and online payment
  integration. I currently work as a
  <span className="mx-1 font-bold text-cyan-300">Web Developer at Abyar</span>
  (a Kuwaiti company), building WordPress and full-stack web projects, and I am the
  <span className="mx-1 font-bold text-cyan-300">Backend Team Leader at CodeExa</span>,
  where I own the API architecture and lead the backend team.

  <br /><br />

  I am also the founder of
  <a href="https://morvix.dev-morvix.workers.dev/en" target="_blank" rel="noopener noreferrer" className="mx-1 font-bold text-cyan-300 underline-offset-4 hover:underline">MORVEX</a>,
  a multidisciplinary engineering and technology company, and of
  <a href="https://simu-vision-core.lovable.app/" target="_blank" rel="noopener noreferrer" className="mx-1 font-bold text-cyan-300 underline-offset-4 hover:underline">ROBOVANCE Academy</a>,
  an engineering academy that trains future robotics engineers.

  <br /><br />

  On the AI side, I build complete AI agents end to end and use
  <span className="mx-1 font-bold text-cyan-300">Claude Code and Codex</span>
  every day to build, test and review code. I have also taught as a technical
  lecturer at GUC, CUE and AASTMT, and worked in B2B sales with Gulf clients.

  <br /><br />

  I am passionate about continuous learning and innovation, especially in
  combining engineering with AI to create smart and impactful systems.
  I enjoy working on challenging projects that push my technical and
  problem-solving skills to the next level.
</p>

        {/* INFO BOX */}
        <div className="mt-6 grid gap-4 md:grid-cols-2">

          <div className="flex items-center gap-3 text-slate-300">
            <FaMapMarkerAlt /> Cairo, Egypt
          </div>

          <div className="flex items-center gap-3 text-slate-300">
            <FaPhone /> +20 115-2371-851
          </div>

          <a href="mailto:mohamedsaiiid1421973@gmail.com" className="flex items-center gap-3 break-all text-slate-300 hover:text-cyan-300">
            <FaEnvelope className="shrink-0" /> mohamedsaiiid1421973@gmail.com
          </a>

          <a href={resume} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-cyan-300 hover:underline">
            📄 View Resume
          </a>

        </div>

        {/* DIVIDER */}
        <div className="my-8 border-t border-white/10"></div>

        {/* EDUCATION */}
        <h2 className="mb-6 flex items-center gap-2 text-2xl font-bold text-slate-200">
          <FaGraduationCap /> Education
        </h2>

        <div className="rounded-2xl bg-white/5 p-6 shadow-lg">
          <h3 className="text-xl font-bold text-slate-200">
            New Cairo Technological University
          </h3>

          <p className="text-slate-400">
            Bachelor of Technology – Mechatronics Technology
          </p>

          <p className="mt-2 text-slate-400">
            GPA: 3.68 / 4.0 (Excellent) • Graduated: June 2026
          </p>
        </div>

        {/* DIVIDER */}
        <div className="my-8 border-t border-white/10"></div>

        {/* SOCIAL */}
        <h2 className="mb-4 text-xl font-bold text-slate-200">
          Connect With Me
        </h2>

        <div className="flex gap-4">

          <a href="https://www.facebook.com/share/1KSsKmCETp/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="rounded-full bg-white/10 p-4 hover:bg-cyan-400 hover:text-black transition">
            <FaFacebookF />
          </a>

          <a href="https://www.linkedin.com/in/mohamed-saeed-993064418" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="rounded-full bg-white/10 p-4 hover:bg-cyan-400 hover:text-black transition">
            <FaLinkedinIn />
          </a>

          <a href="https://www.instagram.com/mohamedhappy226?igsh=cnJ5cDRvbGNpNmxk" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="rounded-full bg-white/10 p-4 hover:bg-cyan-400 hover:text-black transition">
            <FaInstagram />
          </a>

          <a href="https://github.com/MohamedHappy226" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="rounded-full bg-white/10 p-4 hover:bg-cyan-400 hover:text-black transition">
            <FaGithub />
          </a>

        </div>

      </motion.div>
    </main>
  );
}